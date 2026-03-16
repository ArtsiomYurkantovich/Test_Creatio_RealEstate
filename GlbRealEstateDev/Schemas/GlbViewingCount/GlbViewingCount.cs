namespace Terrasoft.Configuration {
    using System;
    using Terrasoft.Web.Http.Abstractions;
    using Terrasoft.Core;
    using Terrasoft.Core.DB;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Packages;

    [ExpressionConverter("ViewingCount")]
    public class GlbViewingCount : IExpressionConverter {
		public string Evaluate(object value, string arguments = "") {
            try {
                var httpContext = HttpContext.Current;
                var userConnection = httpContext?.Session?["UserConnection"] as UserConnection;

                if (userConnection == null) {
                    return "0";
                }

                if (value == null || value == DBNull.Value) {
                    return "0";
                }

                if (!Guid.TryParse(value.ToString(), out Guid realEstateId) || realEstateId == Guid.Empty) {
                    return "0";
                }

                return GetViewingCount(userConnection, realEstateId).ToString();
            } catch {
                return "0";
            }
        }

        private int GetViewingCount(UserConnection userConnection, Guid realEstateId) {
            var select = new Select(userConnection)
                .Column(Func.Count("Id"))
                .From("GlbRealEstateViewing")
                .Where("GlbRealEstateId").IsEqual(Column.Parameter(realEstateId)) as Select;

            var result = select.ExecuteScalar<object>();
            return result == null || result == DBNull.Value ? 0 : Convert.ToInt32(result);
        }
    }
}