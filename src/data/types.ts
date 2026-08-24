export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export type EndpointStatus = 'stable' | 'beta' | 'deprecated';

export interface ParamDef {
  name: string;
  in: 'body' | 'query' | 'path' | 'header';
  type: string;
  required: boolean;
  description: string;
  /** Objects and arrays are allowed so nested body params can carry a real example. */
  example: unknown;
}

export interface ResponseFieldDef {
  name: string;
  type: string;
  description: string;
}

export interface ErrorCodeDef {
  code: number;
  slug: string;
}

export interface AuthDef {
  type: 'apiKey';
  headerName: string;
  description: string;
}

export interface EndpointDef {
  id: string;
  groupId: string;
  method: HttpMethod;
  path: string;
  name: string;
  summary: string;
  status: EndpointStatus;
  auth: AuthDef;
  hipaaPhi: boolean;
  params: ParamDef[];
  /**
   * Request body shown in the code samples. Defaults to one key per `in: 'body'`
   * param; set it when the params table breaks a nested body into dotted rows
   * (`pagination.pageSize`) that would not reassemble into valid JSON.
   */
  exampleRequest?: unknown;
  responseFields: ResponseFieldDef[];
  exampleResponse: unknown;
  errors: ErrorCodeDef[];
}

export interface GroupDef {
  id: string;
  name: string;
  status?: EndpointStatus;
  comingSoon?: boolean;
}
