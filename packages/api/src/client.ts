export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export interface ApiClientOptions {
  baseUrl: string
  /** 테스트에서 교체할 수 있도록 주입 가능 */
  fetch?: typeof globalThis.fetch
}

export interface ApiClient {
  get: <T>(path: string, init?: RequestInit) => Promise<T>
  post: <T>(path: string, body?: unknown, init?: RequestInit) => Promise<T>
  request: <T>(path: string, init?: RequestInit) => Promise<T>
}

/** 두 앱이 공유하는 최소 HTTP 클라이언트. 인증/인터셉터는 필요해질 때 여기에 추가합니다. */
export function createApiClient({
  baseUrl,
  fetch = globalThis.fetch,
}: ApiClientOptions): ApiClient {
  async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(new URL(path, baseUrl), {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...init?.headers,
      },
    })

    if (!response.ok) {
      throw new ApiError(response.status, `${init?.method ?? 'GET'} ${path} 실패`)
    }

    if (response.status === 204) {
      return undefined as T
    }

    return (await response.json()) as T
  }

  return {
    request,
    get: (path, init) => request(path, { ...init, method: 'GET' }),
    post: (path, body, init) =>
      request(path, {
        ...init,
        method: 'POST',
        body: body === undefined ? undefined : JSON.stringify(body),
      }),
  }
}
