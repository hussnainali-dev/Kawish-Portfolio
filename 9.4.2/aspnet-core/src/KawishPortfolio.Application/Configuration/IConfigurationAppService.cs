using System.Threading.Tasks;
using KawishPortfolio.Configuration.Dto;

namespace KawishPortfolio.Configuration
{
    public interface IConfigurationAppService
    {
        Task ChangeUiTheme(ChangeUiThemeInput input);
    }
}
