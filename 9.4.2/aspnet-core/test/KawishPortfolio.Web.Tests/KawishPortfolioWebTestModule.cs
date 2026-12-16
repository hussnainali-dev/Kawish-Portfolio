using Abp.AspNetCore;
using Abp.AspNetCore.TestBase;
using Abp.Modules;
using Abp.Reflection.Extensions;
using KawishPortfolio.EntityFrameworkCore;
using KawishPortfolio.Web.Startup;
using Microsoft.AspNetCore.Mvc.ApplicationParts;

namespace KawishPortfolio.Web.Tests
{
    [DependsOn(
        typeof(KawishPortfolioWebMvcModule),
        typeof(AbpAspNetCoreTestBaseModule)
    )]
    public class KawishPortfolioWebTestModule : AbpModule
    {
        public KawishPortfolioWebTestModule(KawishPortfolioEntityFrameworkModule abpProjectNameEntityFrameworkModule)
        {
            abpProjectNameEntityFrameworkModule.SkipDbContextRegistration = true;
        } 
        
        public override void PreInitialize()
        {
            Configuration.UnitOfWork.IsTransactional = false; //EF Core InMemory DB does not support transactions.
        }

        public override void Initialize()
        {
            IocManager.RegisterAssemblyByConvention(typeof(KawishPortfolioWebTestModule).GetAssembly());
        }
        
        public override void PostInitialize()
        {
            IocManager.Resolve<ApplicationPartManager>()
                .AddApplicationPartsIfNotAddedBefore(typeof(KawishPortfolioWebMvcModule).Assembly);
        }
    }
}