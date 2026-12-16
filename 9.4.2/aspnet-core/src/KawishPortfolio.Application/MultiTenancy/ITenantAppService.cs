using Abp.Application.Services;
using KawishPortfolio.MultiTenancy.Dto;

namespace KawishPortfolio.MultiTenancy
{
    public interface ITenantAppService : IAsyncCrudAppService<TenantDto, int, PagedTenantResultRequestDto, CreateTenantDto, TenantDto>
    {
    }
}

