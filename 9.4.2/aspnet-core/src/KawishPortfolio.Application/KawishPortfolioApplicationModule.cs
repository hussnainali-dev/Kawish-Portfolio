using Abp.AutoMapper;
using Abp.Modules;
using Abp.Reflection.Extensions;
using KawishPortfolio.Authorization;

namespace KawishPortfolio
{
    [DependsOn(
        typeof(KawishPortfolioCoreModule), 
        typeof(AbpAutoMapperModule))]
    public class KawishPortfolioApplicationModule : AbpModule
    {
        public override void PreInitialize()
        {
            Configuration.Authorization.Providers.Add<KawishPortfolioAuthorizationProvider>();
        }

        public override void Initialize()
        {
            var thisAssembly = typeof(KawishPortfolioApplicationModule).GetAssembly();

            IocManager.RegisterAssemblyByConvention(thisAssembly);

            Configuration.Modules.AbpAutoMapper().Configurators.Add(
                // Scan the assembly for classes which inherit from AutoMapper.Profile
                cfg => cfg.AddMaps(thisAssembly)
            );
        }
    }
}
