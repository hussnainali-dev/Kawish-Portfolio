using KawishPortfolio.Debugging;

namespace KawishPortfolio
{
    public class KawishPortfolioConsts
    {
        public const string LocalizationSourceName = "KawishPortfolio";

        public const string ConnectionStringName = "Default";

        public const bool MultiTenancyEnabled = true;


        /// <summary>
        /// Default pass phrase for SimpleStringCipher decrypt/encrypt operations
        /// </summary>
        public static readonly string DefaultPassPhrase =
            DebugHelper.IsDebug ? "gsKxGZ012HLL3MI5" : "b94be3c77efc43dba8a2b95dc5758694";
    }
}
