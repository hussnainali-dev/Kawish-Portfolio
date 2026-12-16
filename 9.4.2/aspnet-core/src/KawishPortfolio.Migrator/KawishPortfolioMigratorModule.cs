using Microsoft.Extensions.Configuration;
using Castle.MicroKernel.Registration;
using Abp.Events.Bus;
using Abp.Modules;
using Abp.Reflection.Extensions;
using KawishPortfolio.Configuration;
using KawishPortfolio.EntityFrameworkCore;
using KawishPortfolio.Migrator.DependencyInjection;

namespace KawishPortfolio.Migrator
{
    [DependsOn(typeof(KawishPortfolioEntityFrameworkModule))]
    public class KawishPortfolioMigratorModule : AbpModule
    {
        private readonly IConfigurationRoot _appConfiguration;

        public KawishPortfolioMigratorModule(KawishPortfolioEntityFrameworkModule abpProjectNameEntityFrameworkModule)
        {
            abpProjectNameEntityFrameworkModule.SkipDbSeed = true;

            _appConfiguration = AppConfigurations.Get(
                typeof(KawishPortfolioMigratorModule).GetAssembly().GetDirectoryPathOrNull()
            );
        }

        public override void PreInitialize()
        {
            Configuration.DefaultNameOrConnectionString = _appConfiguration.GetConnectionString(
                KawishPortfolioConsts.ConnectionStringName
            );

            Configuration.BackgroundJobs.IsJobExecutionEnabled = false;
            Configuration.ReplaceService(
                typeof(IEventBus), 
                () => IocManager.IocContainer.Register(
                    Component.For<IEventBus>().Instance(NullEventBus.Instance)
                )
            );
        }

        public override void Initialize()
        {
            IocManager.RegisterAssemblyByConvention(typeof(KawishPortfolioMigratorModule).GetAssembly());
            ServiceCollectionRegistrar.Register(IocManager);
        }
    }
}
