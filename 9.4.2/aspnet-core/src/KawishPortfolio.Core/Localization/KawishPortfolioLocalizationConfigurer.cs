using Abp.Configuration.Startup;
using Abp.Localization.Dictionaries;
using Abp.Localization.Dictionaries.Xml;
using Abp.Reflection.Extensions;

namespace KawishPortfolio.Localization
{
    public static class KawishPortfolioLocalizationConfigurer
    {
        public static void Configure(ILocalizationConfiguration localizationConfiguration)
        {
            localizationConfiguration.Sources.Add(
                new DictionaryBasedLocalizationSource(KawishPortfolioConsts.LocalizationSourceName,
                    new XmlEmbeddedFileLocalizationDictionaryProvider(
                        typeof(KawishPortfolioLocalizationConfigurer).GetAssembly(),
                        "KawishPortfolio.Localization.SourceFiles"
                    )
                )
            );
        }
    }
}
