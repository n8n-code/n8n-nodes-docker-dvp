import type { INodeProperties } from 'n8n-workflow';

export const discoveryDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Discovery"
					]
				}
			},
			"options": [
				{
					"name": "Get Namespaces",
					"value": "Get Namespaces",
					"action": "Get namespaces and repos",
					"description": "Gets a list of your namespaces and repos which have data available",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/"
						}
					}
				},
				{
					"name": "Get Namespace",
					"value": "Get Namespace",
					"action": "Get namespace",
					"description": "Gets metadata associated with specified namespace, including extra repos associated with the namespace",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/namespaces/{{$parameter[\"namespace\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Discovery"
					],
					"operation": [
						"Get Namespaces"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_hubauth",
			"type": "string",
			"default": "",
			"description": "JWT Bearer Authentication is required to access the Docker DVP Data API.  \n  \nNote - PATs are not supported on this API  \n  \nThis authentication documentation is duplicated from the [Hub API Authentication docs](https://docs.docker.com/docker-hub/api/latest/#tag/authentication)\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Discovery"
					],
					"operation": [
						"Get Namespaces"
					]
				}
			}
		},
		{
			"displayName": "GET /namespaces/{namespace}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Discovery"
					],
					"operation": [
						"Get Namespace"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "namespace",
			"required": true,
			"description": "Namespace to fetch data for",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Discovery"
					],
					"operation": [
						"Get Namespace"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_hubauth",
			"type": "string",
			"default": "",
			"description": "JWT Bearer Authentication is required to access the Docker DVP Data API.  \n  \nNote - PATs are not supported on this API  \n  \nThis authentication documentation is duplicated from the [Hub API Authentication docs](https://docs.docker.com/docker-hub/api/latest/#tag/authentication)\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Discovery"
					],
					"operation": [
						"Get Namespace"
					]
				}
			}
		},
];
