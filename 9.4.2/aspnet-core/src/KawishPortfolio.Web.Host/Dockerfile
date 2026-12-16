FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build

WORKDIR /src
COPY ["src/KawishPortfolio.Web.Host/KawishPortfolio.Web.Host.csproj", "src/KawishPortfolio.Web.Host/"]
COPY ["src/KawishPortfolio.Web.Core/KawishPortfolio.Web.Core.csproj", "src/KawishPortfolio.Web.Core/"]
COPY ["src/KawishPortfolio.Application/KawishPortfolio.Application.csproj", "src/KawishPortfolio.Application/"]
COPY ["src/KawishPortfolio.Core/KawishPortfolio.Core.csproj", "src/KawishPortfolio.Core/"]
COPY ["src/KawishPortfolio.EntityFrameworkCore/KawishPortfolio.EntityFrameworkCore.csproj", "src/KawishPortfolio.EntityFrameworkCore/"]
WORKDIR "/src/src/KawishPortfolio.Web.Host"
RUN dotnet restore 

WORKDIR /src
COPY ["src/KawishPortfolio.Web.Host", "src/KawishPortfolio.Web.Host"]
COPY ["src/KawishPortfolio.Web.Core", "src/KawishPortfolio.Web.Core"]
COPY ["src/KawishPortfolio.Application", "src/KawishPortfolio.Application"]
COPY ["src/KawishPortfolio.Core", "src/KawishPortfolio.Core"]
COPY ["src/KawishPortfolio.EntityFrameworkCore", "src/KawishPortfolio.EntityFrameworkCore"]
WORKDIR "/src/src/KawishPortfolio.Web.Host"
RUN dotnet publish -c Release -o /publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:8.0
EXPOSE 80
WORKDIR /app
COPY --from=build /publish .
ENTRYPOINT ["dotnet", "KawishPortfolio.Web.Host.dll"]
