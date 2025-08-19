# Stage 1: Build
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["dotnet-api.csproj", "."]
RUN dotnet restore "./dotnet-api.csproj"
COPY . .
RUN dotnet publish "dotnet-api.csproj" -c Release -o /app/publish

# Stage 2: Run
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .
# The default port for ASP.NET Core is 8080
EXPOSE 8080
ENTRYPOINT ["dotnet", "dotnet-api.dll"]
