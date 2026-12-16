using System.Threading.Tasks;
using Abp.Authorization;
using Abp.Runtime.Session;
using KawishPortfolio.Configuration.Dto;

namespace KawishPortfolio.Configuration
{
    [AbpAuthorize]
    public class ConfigurationAppService : KawishPortfolioAppServiceBase, IConfigurationAppService
    {
        public async Task ChangeUiTheme(ChangeUiThemeInput input)
        {
            await SettingManager.ChangeSettingForUserAsync(AbpSession.ToUserIdentifier(), AppSettingNames.UiTheme, input.Theme);
        }
    }
}
