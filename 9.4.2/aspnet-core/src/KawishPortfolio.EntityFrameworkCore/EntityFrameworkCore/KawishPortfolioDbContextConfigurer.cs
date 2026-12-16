using System.Data.Common;
using Microsoft.EntityFrameworkCore;

namespace KawishPortfolio.EntityFrameworkCore
{
    public static class KawishPortfolioDbContextConfigurer
    {
        public static void Configure(DbContextOptionsBuilder<KawishPortfolioDbContext> builder, string connectionString)
        {
            builder.UseSqlServer(connectionString);
        }

        public static void Configure(DbContextOptionsBuilder<KawishPortfolioDbContext> builder, DbConnection connection)
        {
            builder.UseSqlServer(connection);
        }
    }
}
