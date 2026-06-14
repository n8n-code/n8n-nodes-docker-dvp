import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DockerDvpApi implements ICredentialType {
        name = 'N8nDevDockerDvpApi';

        displayName = 'Docker Dvp API';

        icon: Icon = { light: 'file:../nodes/DockerDvp/docker-dvp.png', dark: 'file:../nodes/DockerDvp/docker-dvp.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://hub.docker.com/api/publisher/analytics/v1',
                        required: true,
                        placeholder: 'https://hub.docker.com/api/publisher/analytics/v1',
                        description: 'The base URL of your Docker Dvp API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
