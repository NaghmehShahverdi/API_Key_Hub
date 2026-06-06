export type ApiKeyStatus = "active" | "revoked";

export type ApiKeyRecord = {
  id: string;
  name: string;
  key: string;
  createdAt: string;
  lastUsedAt: string | null;
  status: ApiKeyStatus;
};

export type ApiKeysResponse = {
  apiKeys: ApiKeyRecord[];
};

export type ApiKeyResponse = {
  apiKey: ApiKeyRecord;
};
