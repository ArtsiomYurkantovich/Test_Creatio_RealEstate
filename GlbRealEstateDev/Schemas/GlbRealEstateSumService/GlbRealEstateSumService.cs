namespace Terrasoft.Configuration
{
	using System;
	using System.Runtime.Serialization;
	using System.ServiceModel;
	using System.ServiceModel.Activation;
	using System.ServiceModel.Web;
	using Terrasoft.Core;
	using Terrasoft.Core.DB;
	using Terrasoft.Web.Common;

	[ServiceContract]
	[AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
	public class GlbRealEstateSumService : BaseService
	{
		[OperationContract]
		[WebInvoke(
			Method = "POST",
			RequestFormat = WebMessageFormat.Json,
			ResponseFormat = WebMessageFormat.Json,
			BodyStyle = WebMessageBodyStyle.Bare)]
		public GlbRealEstateSumResponse GetRealEstatePriceSum(GlbRealEstateSumRequest request)
		{
			var response = new GlbRealEstateSumResponse();

			if (request == null ||
				request.RealEstateTypeId == Guid.Empty ||
				request.OfferTypeId == Guid.Empty)
			{
				response.Sum = -1;
				return response;
			}

			var select = new Select(UserConnection)
				.Column(Func.Sum("GlbPrice")).As("TotalSum")
				.From("GlbRealEstate")
				.Where("GlbRealEstateTypeId").IsEqual(Column.Parameter(request.RealEstateTypeId))
					.And("GlbRealEstateOfferTypeId").IsEqual(Column.Parameter(request.OfferTypeId)) as Select;

			object result = select.ExecuteScalar<object>();
			decimal totalSum = 0;

			if (result != null && result != DBNull.Value)
			{
				totalSum = Convert.ToDecimal(result);
			}

			response.Sum = totalSum;
			return response;
		}
	}

	[DataContract]
	public class GlbRealEstateSumRequest
	{
		[DataMember(Name = "realEstateTypeId")]
		public Guid RealEstateTypeId { get; set; }

		[DataMember(Name = "offerTypeId")]
		public Guid OfferTypeId { get; set; }
	}

	[DataContract]
	public class GlbRealEstateSumResponse
	{
		[DataMember(Name = "sum")]
		public decimal Sum { get; set; }
	}
}