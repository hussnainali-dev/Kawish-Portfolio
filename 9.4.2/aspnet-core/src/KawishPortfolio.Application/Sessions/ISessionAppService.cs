using System.Threading.Tasks;
using Abp.Application.Services;
using KawishPortfolio.Sessions.Dto;

namespace KawishPortfolio.Sessions
{
    public interface ISessionAppService : IApplicationService
    {
        Task<GetCurrentLoginInformationsOutput> GetCurrentLoginInformations();
    }
}
