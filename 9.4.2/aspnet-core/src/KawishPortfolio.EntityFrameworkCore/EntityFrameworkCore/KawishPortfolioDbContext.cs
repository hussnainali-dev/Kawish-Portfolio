using Microsoft.EntityFrameworkCore;
using Abp.Zero.EntityFrameworkCore;
using KawishPortfolio.Authorization.Roles;
using KawishPortfolio.Authorization.Users;
using KawishPortfolio.MultiTenancy;

namespace KawishPortfolio.EntityFrameworkCore
{
    public class KawishPortfolioDbContext : AbpZeroDbContext<Tenant, Role, User, KawishPortfolioDbContext>
    {
        /* Define a DbSet for each entity of the application */
        
        public KawishPortfolioDbContext(DbContextOptions<KawishPortfolioDbContext> options)
            : base(options)
        {
        }
    }
}
