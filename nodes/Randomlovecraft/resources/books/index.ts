import type { INodeProperties } from 'n8n-workflow';

export const booksDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Books"
					]
				}
			},
			"options": [
				{
					"name": "Get Books",
					"value": "Get Books",
					"action": "List all books",
					"description": "List all books",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/books"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /books",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Books"
					],
					"operation": [
						"Get Books"
					]
				}
			}
		},
];
