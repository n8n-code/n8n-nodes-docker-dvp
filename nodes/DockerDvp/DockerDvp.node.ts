import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { authenticationDescription } from './resources/authentication';
import { namespacesDescription } from './resources/namespaces';
import { discoveryDescription } from './resources/discovery';

export class DockerDvp implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Docker Dvp',
                name: 'N8nDevDockerDvp',
                icon: { light: 'file:./docker-dvp.png', dark: 'file:./docker-dvp.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Docker DVP Data API provides image pull analytics for verified publishers\' namespaces.',
                defaults: { name: 'Docker Dvp' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDockerDvpApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Authentication",
					"value": "Authentication",
					"description": ""
				},
				{
					"name": "Namespaces",
					"value": "Namespaces",
					"description": ""
				},
				{
					"name": "Discovery",
					"value": "Discovery",
					"description": ""
				}
			],
			"default": ""
		},
		...authenticationDescription,
		...namespacesDescription,
		...discoveryDescription
                ],
        };
}
