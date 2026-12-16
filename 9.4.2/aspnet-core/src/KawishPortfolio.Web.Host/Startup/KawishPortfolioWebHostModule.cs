using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;
using Abp.Modules;
using Abp.Reflection.Extensions;
using KawishPortfolio.Configuration;

namespace KawishPortfolio.Web.Host.Startup
{
    [DependsOn(
       typeof(KawishPortfolioWebCoreModule))]
    public class KawishPortfolioWebHostModule: AbpModule
    {
        private readonly IWebHostEnvironment _env;
        private readonly IConfigurationRoot _appConfiguration;

        public KawishPortfolioWebHostModule(IWebHostEnvironment env)
        {
            _env = env;
            _appConfiguration = env.GetAppConfiguration();
        }

        public override void Initialize()
        {
            IocManager.RegisterAssemblyByConvention(typeof(KawishPortfolioWebHostModule).GetAssembly());
        }
    }
}
