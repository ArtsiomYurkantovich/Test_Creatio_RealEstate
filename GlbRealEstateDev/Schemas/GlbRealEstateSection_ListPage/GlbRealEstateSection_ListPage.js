define("GlbRealEstateSection_ListPage", /**SCHEMA_DEPS*/[]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/()/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "MenuItem_ImportFromExcel",
				"values": {
					"clicked": {
						"request": "crt.ImportDataRequest",
						"params": {
							"entitySchemaName": "GlbRealEstate"
						}
					}
				}
			},
			{
				"operation": "merge",
				"name": "FolderTree",
				"values": {
					"sourceSchemaName": "FolderTree",
					"rootSchemaName": "GlbRealEstate"
				}
			},
			{
				"operation": "merge",
				"name": "DataTable",
				"values": {
					"columns": [
						{
							"id": "glb-name-column",
							"code": "PDS_GlbName",
							"caption": "#ResourceString(PDS_GlbName)#",
							"dataValueType": 1
						},
						{
							"id": "glb-price-column",
							"code": "PDS_GlbPrice",
							"caption": "#ResourceString(PDS_GlbPrice)#",
							"dataValueType": 6
						},
						{
							"id": "glb-area-column",
							"code": "PDS_GlbArea",
							"caption": "#ResourceString(PDS_GlbArea)#",
							"dataValueType": 6
						},
						{
							"id": "glb-type-column",
							"code": "PDS_GlbRealEstateType",
							"caption": "#ResourceString(PDS_GlbRealEstateType)#",
							"dataValueType": 10
						},
						{
							"id": "glb-offer-type-column",
							"code": "PDS_GlbRealEstateOfferType",
							"caption": "#ResourceString(PDS_GlbRealEstateOfferType)#",
							"dataValueType": 10
						},
						{
							"id": "glb-comment-column",
							"code": "PDS_GlbComment",
							"caption": "#ResourceString(PDS_GlbComment)#",
							"dataValueType": 28
						},
						{
							"id": "glb-commission-column",
							"code": "PDS_GlbCommission",
							"caption": "#ResourceString(PDS_GlbCommission)#",
							"dataValueType": 6
						},
						{
							"id": "glb-created-on-column",
							"code": "PDS_CreatedOn",
							"caption": "#ResourceString(PDS_CreatedOn)#",
							"dataValueType": 7
						},
						{
							"id": "glb-created-by-column",
							"code": "PDS_CreatedBy",
							"caption": "#ResourceString(PDS_CreatedBy)#",
							"dataValueType": 10
						}
					]
				}
			},
			{
				"operation": "merge",
				"name": "Dashboards",
				"values": {
					"_designOptions": {
						"entitySchemaName": "GlbRealEstate",
						"dependencies": [
							{
								"attributePath": "Id",
								"relationPath": "PDS.Id"
							}
						],
						"filters": []
					}
				}
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,

		viewModelConfigDiff: /**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"attributes",
					"Items",
					"viewModelConfig",
					"attributes"
				],
				"values": {
					"PDS_GlbName": {
						"modelConfig": {
							"path": "PDS.GlbName"
						}
					},
					"PDS_GlbPrice": {
						"modelConfig": {
							"path": "PDS.GlbPrice"
						}
					},
					"PDS_GlbArea": {
						"modelConfig": {
							"path": "PDS.GlbArea"
						}
					},
					"PDS_GlbRealEstateType": {
						"modelConfig": {
							"path": "PDS.GlbRealEstateType"
						}
					},
					"PDS_GlbRealEstateOfferType": {
						"modelConfig": {
							"path": "PDS.GlbRealEstateOfferType"
						}
					},
					"PDS_GlbComment": {
						"modelConfig": {
							"path": "PDS.GlbComment"
						}
					},
					"PDS_GlbCommission": {
						"modelConfig": {
							"path": "PDS.GlbCommission"
						}
					},
					"PDS_CreatedOn": {
						"modelConfig": {
							"path": "PDS.CreatedOn"
						}
					},
					"PDS_CreatedBy": {
						"modelConfig": {
							"path": "PDS.CreatedBy"
						}
					}
				}
			}
		]/**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/,

		modelConfigDiff: /**SCHEMA_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"dataSources",
					"PDS",
					"config"
				],
				"values": {
					"entitySchemaName": "GlbRealEstate"
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,

		handlers: /**SCHEMA_HANDLERS*/[]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});