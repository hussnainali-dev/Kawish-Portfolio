using Abp.AspNetCore.Mvc.Controllers;
using Abp.IdentityFramework;
using Microsoft.AspNetCore.Identity;

namespace KawishPortfolio.Controllers
{
    public abstract class KawishPortfolioControllerBase: AbpController
    {
        protected KawishPortfolioControllerBase()
        {
            LocalizationSourceName = KawishPortfolioConsts.LocalizationSourceName;
        }

        protected void CheckErrors(IdentityResult identityResult)
        {
            identityResult.CheckErrors(LocalizationManager);
        }
    }
}
