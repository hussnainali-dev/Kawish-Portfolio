using System.Threading.Tasks;
using KawishPortfolio.Models.TokenAuth;
using KawishPortfolio.Web.Controllers;
using Shouldly;
using Xunit;

namespace KawishPortfolio.Web.Tests.Controllers
{
    public class HomeController_Tests: KawishPortfolioWebTestBase
    {
        [Fact]
        public async Task Index_Test()
        {
            await AuthenticateAsync(null, new AuthenticateModel
            {
                UserNameOrEmailAddress = "admin",
                Password = "123qwe"
            });

            //Act
            var response = await GetResponseAsStringAsync(
                GetUrl<HomeController>(nameof(HomeController.Index))
            );

            //Assert
            response.ShouldNotBeNullOrEmpty();
        }
    }
}