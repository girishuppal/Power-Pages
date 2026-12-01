# Site Settings


##Server Logic

|Site Settings |Description | Value |
|---|---|---|
|ServerLogic/Enabled | Enable / Disable feature | (true or false)|
|ServerLogic/AllowedDomains |Restrict which external domains can be called |All domains allowed |
|ServerLogic/TimeoutInSeconds |Maximum execution time (in seconds). Time out can be increased up to 240 seconds |120|
|ServerLogic/AllowNetworkingToAllDomains |Allow networking across domains |(true or false) |
| | | |

##Web API

|Site Settings |Description | Value |
|---|---|---|
|WebApi/Enabled | | true / false|
|WebApi/error/innererror | |true / false |
|WebApi/EntityPermissionsEnabled | |true / false |
|WebApi/xx_yyy/disableodatafilter | |true / false |
|WebApi/xx_yytable/enabled | |true / false |
|WebApi/xx_yytable/fields | | true / false|
|Authentication/Registration/WebApi | |true / false |


##Authentication

|Site Settings |Description | Value |
|---|---|---|
|Authentication/OpenAuth/Facebook/AppId|  | |
|Authentication/OpenIdConnect/AAD-B2C_1/AllowContactMappingWith? | |true / false |
|Authentication/OpenIdConnect/AAD-B2C_1/Authority | | |
|Authentication/OpenIdConnect/AAD-B2C_1/Caption | | |
|Authentication/OpenIdConnect/AAD-B2C_1/ClientId | | |
|Authentication/OpenIdConnect/AAD-B2C_1/DefaultPolicyId | | |
|Authentication/OpenIdConnect/AAD-B2C_1/ExternalLogoutEnabled | | |
|Authentication/OpenIdConnect/AAD-B2C_1/PasswordResetPolicyId | | |
|Authentication/OpenIdConnect/AAD-B2C_1/RedirectUri | | |
|Authentication/OpenIdConnect/AAD-B2C_1/RegistrationEnabled | | |
|Authentication/OpenIdConnect/AAD-B2C_1/ValidIssuers | | |
|Authentication/OpenIdConnect/AAD-B2C_1/ | | |
|Authentication/OpenIdConnect/AAD-B2C_1/ | | |
|Authentication/OpenIdConnect/AAD-B2C_1/ | | |
|Authentication/Registration/DenyMinors |Denies use of the site by minors | |
|Authentication/Registration/DenyMinorsWithoutParentalConsent |Denies use of the site by minors without parental consent. | |
|Authentication/Registration/TermsAgreementEnabled |page displays the terms and conditions of the site |true / false |
|Authentication/Registration/TermsPublicationDate | | A date/time value (GMT) to represent the effective date of the current published terms and conditions|
|Authentication/Registration/RequiresConfirmation | | true / false|
|Authentication/Registration/RequiresInvitation| |true / false |
| | | |


## Security

|Site Settings |Description | Value |
|---|---|---|
|HTTP/Access-Control-Allow-Credentials |The only valid value for this header is true (case-sensitive). If you don't need credentials, omit this header entirely (rather than setting its value to false)| |
|HTTP/Access-Control-Allow-Headers |A comma-delimited list of the supported HTTP request headers| |
|HTTP/Access-Control-Allow-Origin |URL of the Microsoft Dataverse instance, such as https://contoso.crm.dynamics.com. To allow any URI to access your resources, use *. |False or remove the setting | 
|HTTP/Access-Control-Allow-Credentials|Access-Control-Allow-Credentials restriction |False or remove the setting | 
|HTTP/Content-Security-Policy|Controls resources the user agent is allowed to load for a given page |script-src https: 'nonce' | 
|HTTP/Content-Security-Policy-Report-Only |Allows web developers to experiment with policies by monitoring, but not enforcing, their effects. These violation reports consist of JSON documents sent via an HTTP POST request to the specified URI. | |
|HTTP/X-Frame-Options|Indicates whether a browser should be allowed to render a page in a <frame>, <iframe>, <embed> or <object> | SAMEORIGIN or DENY| 
|HTTP/X-Content-Type-Options|Disables MIME sniffing and forces browser to use the type given in Content-Type |nosniff | 
|HTTP/Access-Control-Max-Age|	Maximum number of seconds the results can be cached||
|HTTP/Access-Control-Expose-Headers	Access-Control-Expose-Headers|	A comma-delimited list of HTTP header names other than the simple response headers that the resource might use and can be exposed. | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |


##Date Time

|Site Settings |Description | Value |
|---|---|---|
|DateTime/DateFormat| Date format display change  |dd/MM/yyyy |
|DateTime/TimeFormat| Time format display change |HH:mm tt |
|DateTime/DateTimeFormat|The format for full date and time used on the website| |

##Others

|Site Settings |Description | Value |
|---|---|---|
|UserTrace/Debug |Enable Diagnostic settings for Power Pages site |true / false |
|Portal/Lookup/Modal/Grid/PageSize | controls page size for lookup modal grids|10 |
|Footer/OutputCache/Enabled| enable output caching for footer. |true / false |
|Header/OutputCache/Enabled|  enable output caching for header.|true / false |
| | | |
| | | |
|Bingmaps/credentials |Unique key to authenticate requests to the Bing Maps API | |
|Bingmaps/restURL |URL to the Bing Maps REST API | |
| | | |
|Profile/ForceSignUp | |true / false |
|Profile/ShowMarketingOptionsPanel| |true / false |
| | | |
|Search/Enabled | | true / false|
| | | |
|Site/EnableDefaultHtmlEncoding | | |
|EnhancedFileUpload | |true / false |

