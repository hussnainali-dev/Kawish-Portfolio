using Abp.Authorization;
using KawishPortfolio.Authorization.Roles;
using KawishPortfolio.Authorization.Users;

namespace KawishPortfolio.Authorization
{
    public class PermissionChecker : PermissionChecker<Role, User>
    {
        public PermissionChecker(UserManager userManager)
            : base(userManager)
        {
        }
    }
}
