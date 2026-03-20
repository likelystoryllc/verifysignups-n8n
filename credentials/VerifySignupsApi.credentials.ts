import type { ICredentialType, INodeProperties } from 'n8n-workflow';

export class VerifySignupsApi implements ICredentialType {
    name = 'verifySignupsApi';
    displayName = 'VerifySignups API';
    documentationUrl = 'https://verifysignups.com/docs';
    properties: INodeProperties[] = [
        {
            displayName: 'API Key',
            name: 'apiKey',
            type: 'string',
            typeOptions: { password: true },
            default: '',
            required: true,
            hint: 'Get your API key at verifysignups.com/dashboard',
        },
    ];
    authenticate = {
        type: 'generic' as const,
        properties: {
            headers: {
                Authorization: '=Bearer {{$credentials.apiKey}}',
            },
        },
    };
    test = {
        request: {
            baseURL: 'https://api.verifysignups.com',
            url: '/verify',
            qs: { email: 'test@gmail.com' },
        },
    };
}
