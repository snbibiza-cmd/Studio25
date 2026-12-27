export const WEB3FORMS_ACCESS_KEY = 'c99e5bc4-c3a4-482d-b08b-b6254280833e';
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export interface Web3FormPayload {
  subject: string;
  name: string;
  email: string;
  message: string;
  fromName?: string;
  fields?: Record<string, string | undefined>;
}

export interface Web3FormResult {
  ok: boolean;
  message?: string;
}

export async function submitWeb3Form(payload: Web3FormPayload): Promise<Web3FormResult> {
  try {
    const body: Record<string, string> = {
      access_key: WEB3FORMS_ACCESS_KEY,
      from_name: payload.fromName || 'STUDIO25 Website',
      subject: payload.subject,
      name: payload.name.trim(),
      email: payload.email.trim(),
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

    if (res.ok && data?.success) {
      return { ok: true, message: data.message };
    }

    return {
      ok: false,
      message: data?.message || 'Could not send your message right now. Please try again.',
    };
  } catch {
    return {
      ok: false,
      message: 'Network error while sending. Please check your connection and try again.',
    };
  }
}
