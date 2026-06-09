import type { INodeProperties } from 'n8n-workflow';

export const sentencesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Sentences"
					]
				}
			},
			"options": [
				{
					"name": "Get Sentences From Book",
					"value": "Get Sentences From Book",
					"action": "Random sentences from a specific book",
					"description": "Random sentences from a specific book",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/books/{{$parameter[\"id\"]}}/sentences"
						}
					}
				},
				{
					"name": "Get Sentences",
					"value": "Get Sentences",
					"action": "A random sentence",
					"description": "A random sentence",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sentences"
						}
					}
				},
				{
					"name": "Get Specific Sentence",
					"value": "Get Specific Sentence",
					"action": "A specific sentence",
					"description": "A specific sentence",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sentences/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /books/{id}/sentences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sentences"
					],
					"operation": [
						"Get Sentences From Book"
					]
				}
			}
		},
		{
			"displayName": "GET /sentences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sentences"
					],
					"operation": [
						"Get Sentences"
					]
				}
			}
		},
		{
			"displayName": "GET /sentences/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sentences"
					],
					"operation": [
						"Get Specific Sentence"
					]
				}
			}
		},
];
