using System.Threading.Tasks;
using Abp.Application.Services;
using KawishPortfolio.Authorization.Accounts.Dto;

namespace KawishPortfolio.Authorization.Accounts
{
    public interface IAccountAppService : IApplicationService
    {
        Task<IsTenantAvailableOutput> IsTenantAvailable(IsTenantAvailableInput input);

        Task<RegisterOutput> Register(RegisterInput input);
    }
}
