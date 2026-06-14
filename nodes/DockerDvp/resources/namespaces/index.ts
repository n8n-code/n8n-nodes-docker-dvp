import type { INodeProperties } from 'n8n-workflow';

export const namespacesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					]
				}
			},
			"options": [
				{
					"name": "Get Namespace Years",
					"value": "Get Namespace Years",
					"action": "Get years with data",
					"description": "Gets a list of years that have data for the given namespace",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/namespaces/{{$parameter[\"namespace\"]}}/pulls/exports/years"
						}
					}
				},
				{
					"name": "Get Namespace Timespans",
					"value": "Get Namespace Timespans",
					"action": "Get timespans with data",
					"description": "Gets a list of timespans of the given type that have data for the given namespace and year",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/namespaces/{{$parameter[\"namespace\"]}}/pulls/exports/years/{{$parameter[\"year\"]}}/{{$parameter[\"timespantype\"]}}"
						}
					}
				},
				{
					"name": "Get Namespace Timespan Metadata",
					"value": "Get Namespace Timespan Metadata",
					"action": "Get namespace metadata for timespan",
					"description": "Gets info about data for the given namespace and timespan",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/namespaces/{{$parameter[\"namespace\"]}}/pulls/exports/years/{{$parameter[\"year\"]}}/{{$parameter[\"timespantype\"]}}/{{$parameter[\"timespan\"]}}"
						}
					}
				},
				{
					"name": "Get Namespace Data By Timespan",
					"value": "Get Namespace Data By Timespan",
					"action": "Get namespace data for timespan",
					"description": "Gets a list of URLs that can be used to download the pull data for the given namespace and timespan",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/namespaces/{{$parameter[\"namespace\"]}}/pulls/exports/years/{{$parameter[\"year\"]}}/{{$parameter[\"timespantype\"]}}/{{$parameter[\"timespan\"]}}/{{$parameter[\"dataview\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /namespaces/{namespace}/pulls/exports/years",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Years"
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
						"Namespaces"
					],
					"operation": [
						"Get Namespace Years"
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
						"Namespaces"
					],
					"operation": [
						"Get Namespace Years"
					]
				}
			}
		},
		{
			"displayName": "GET /namespaces/{namespace}/pulls/exports/years/{year}/{timespantype}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Timespans"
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
						"Namespaces"
					],
					"operation": [
						"Get Namespace Timespans"
					]
				}
			}
		},
		{
			"displayName": "Year",
			"name": "year",
			"required": true,
			"description": "Year to fetch data for",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Timespans"
					]
				}
			}
		},
		{
			"displayName": "Timespantype",
			"name": "timespantype",
			"required": true,
			"description": "Type of timespan to fetch data for",
			"default": "months",
			"type": "options",
			"options": [
				{
					"name": "Months",
					"value": "months"
				},
				{
					"name": "Weeks",
					"value": "weeks"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Timespans"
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
						"Namespaces"
					],
					"operation": [
						"Get Namespace Timespans"
					]
				}
			}
		},
		{
			"displayName": "GET /namespaces/{namespace}/pulls/exports/years/{year}/{timespantype}/{timespan}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Timespan Metadata"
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
						"Namespaces"
					],
					"operation": [
						"Get Namespace Timespan Metadata"
					]
				}
			}
		},
		{
			"displayName": "Year",
			"name": "year",
			"required": true,
			"description": "Year to fetch data for",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Timespan Metadata"
					]
				}
			}
		},
		{
			"displayName": "Timespantype",
			"name": "timespantype",
			"required": true,
			"description": "Type of timespan to fetch data for",
			"default": "months",
			"type": "options",
			"options": [
				{
					"name": "Months",
					"value": "months"
				},
				{
					"name": "Weeks",
					"value": "weeks"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Timespan Metadata"
					]
				}
			}
		},
		{
			"displayName": "Timespan",
			"name": "timespan",
			"required": true,
			"description": "Timespan to fetch data for",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Timespan Metadata"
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
						"Namespaces"
					],
					"operation": [
						"Get Namespace Timespan Metadata"
					]
				}
			}
		},
		{
			"displayName": "GET /namespaces/{namespace}/pulls/exports/years/{year}/{timespantype}/{timespan}/{dataview}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Data By Timespan"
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
						"Namespaces"
					],
					"operation": [
						"Get Namespace Data By Timespan"
					]
				}
			}
		},
		{
			"displayName": "Year",
			"name": "year",
			"required": true,
			"description": "Year to fetch data for",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Data By Timespan"
					]
				}
			}
		},
		{
			"displayName": "Timespantype",
			"name": "timespantype",
			"required": true,
			"description": "Type of timespan to fetch data for",
			"default": "months",
			"type": "options",
			"options": [
				{
					"name": "Months",
					"value": "months"
				},
				{
					"name": "Weeks",
					"value": "weeks"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Data By Timespan"
					]
				}
			}
		},
		{
			"displayName": "Timespan",
			"name": "timespan",
			"required": true,
			"description": "Timespan to fetch data for",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Data By Timespan"
					]
				}
			}
		},
		{
			"displayName": "Dataview",
			"name": "dataview",
			"required": true,
			"description": "Type of data to fetch",
			"default": "raw",
			"type": "options",
			"options": [
				{
					"name": "Raw",
					"value": "raw"
				},
				{
					"name": "Summary",
					"value": "summary"
				},
				{
					"name": "Repo Summary",
					"value": "repo-summary"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Namespaces"
					],
					"operation": [
						"Get Namespace Data By Timespan"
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
						"Namespaces"
					],
					"operation": [
						"Get Namespace Data By Timespan"
					]
				}
			}
		},
];
