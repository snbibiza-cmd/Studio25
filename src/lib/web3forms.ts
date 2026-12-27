export const WEB3FORMS_ACCESS_KEY = 'c99e5bc4-c3a4-482d-b08b-b6254280833e';
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export interface Web3FormPayload {
  subject?: string;
  name: string;
  email: string;
  message: string;
  fromName?: string;
  botcheck?: boolean;
  fields?: Record<string, string | undefined>;
}

export interface Web3FormResult {
  ok: boolean;
  message?: string;
}

const DEFAULT_ERROR_MESSAGE =
  'Something went wrong. Please try again or contact Studio25 directly.';

export async function submitWeb3Form(payload: Web3FormPayload): Promise<Web3FormResult> {
  if (payload.botcheck) {
    return {
      ok: false,
      message: DEFAULT_ERROR_MESSAGE,
    };
  }

  const trimmedEmail = payload.email.trim();

  try {
    const body: Record<string, string> = {
      access_key: WEB3FORMS_ACCESS_KEY,
      from_name: payload.fromName || 'Studio25',
      subject: payload.subject || 'New Studio25 Enquiry',
      name: payload.name.trim(),
      email: trimmedEmail,
      replyto: trimmedEmail,
      message: payload.message.trim(),
      botcheck: '',
    };

    if (payload.fields) {
      for (const [k, v] of Object.entries(payload.fields)) {
        if (v && v.trim()) {
          body[k] = v.trim();
        }
      }
    }

    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = (await res.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (res.ok && data?.success === true) {
      return { ok: true, message: data.message };
    }

    return {
      ok: false,
      message: DEFAULT_ERROR_MESSAGE,
    };
  } catch {
    return {
      ok: false,
      message: DEFAULT_ERROR_MESSAGE,
    };
  }
}
