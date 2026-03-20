import type {
    IExecuteFunctions,
    INodeExecutionData,
    INodeType,
    INodeTypeDescription,
} from 'n8n-workflow';

export class VerifySignups implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'VerifySignups',
        name: 'verifySignups',
        icon: 'file:verifysignups.svg',
        group: ['transform'],
        version: 1,
        subtitle: 'Verify Email',
        description: 'Verify email addresses — detect disposable, invalid, and undeliverable emails',
        defaults: { name: 'VerifySignups' },
        inputs: ['main'],
        outputs: ['main'],
        credentials: [
            {
                name: 'verifySignupsApi',
                required: true,
            },
        ],
        properties: [
            {
                displayName: 'Email',
                name: 'email',
                type: 'string',
                placeholder: 'user@example.com',
                default: '',
                required: true,
                description: 'The email address to verify',
            },
        ],
    };

    async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
        const items = this.getInputData();
        const results: INodeExecutionData[] = [];

        for (let i = 0; i < items.length; i++) {
            const email = this.getNodeParameter('email', i) as string;

            const response = await this.helpers.requestWithAuthentication.call(
                this,
                'verifySignupsApi',
                {
                    method: 'GET',
                    url: 'https://api.verifysignups.com/verify',
                    qs: { email },
                    json: true,
                }
            );

            results.push({
                json: response,
                pairedItem: { item: i },
            });
        }

        return [results];
    }
}
