const CLIENT_ID = "1572b695-fc98-401e-8be0-14d14e8cbe48";
const CLIENT_SECRET = ".js8Q~asaUCW~spCFlJ4Evr7XsI1SjxkofW3JaxL";
const TENANT_ID = "5753df43-8549-4282-9065-4ba74eec45fb";
const HOSTNAME = "girishmvp.sharepoint.com";
const SITE_PATH = "/sites/Australia";

async function getAccessToken() {
  const body = {
    "client_id": CLIENT_ID,
    "client_secret": CLIENT_SECRET,
    "scope": "https://graph.microsoft.com/.default",
    "grant_type": "client_credentials"
  };
  const tokenResp = await Server.Connector.HttpClient.PostAsync(
    `https://login.microsoftonline.com/${TENANT_ID}/oauth2/v2.0/token`,
    JSON.stringify(body),
    { "Content-Type": "application/x-www-form-urlencoded" },
    "application/x-www-form-urlencoded"
  );
  const tokenJson = JSON.parse(JSON.parse(tokenResp).Body);
  console.log(tokenJson);
  return tokenJson.access_token;
}

async function uploadSharePointStuff(accessToken) {

  const fileName = "One.txt";
  const siteResp = await Server.Connector.HttpClient.GetAsync(
    `https://graph.microsoft.com/v1.0/sites/${HOSTNAME}:${SITE_PATH}`,
    { Authorization: `Bearer ${accessToken}` }
  );
  const siteId = JSON.parse(JSON.parse(siteResp).Body).id;

  const driveResp = await Server.Connector.HttpClient.GetAsync(
    `https://graph.microsoft.com/v1.0/sites/${siteId}/drive`,
    { Authorization: `Bearer ${accessToken}` }
  );
  const driveId = JSON.parse(JSON.parse(driveResp).Body).id;

  Server.Logger.Log("DID:" + driveId);

  const uploadUrl = `https://graph.microsoft.com/v1.0/drives/${driveId}/root:/Tickets/${fileName}:/content`;
  Server.Logger.Log("UURL:" + uploadUrl);

  const payload = JSON.stringify({
        status: "Active",
        lastModified: new Date().toISOString()
    });

  await Server.Connector.HttpClient.PutAsync(
    uploadUrl,
    payload,
    { Authorization: `Bearer ${accessToken}`, "Content-Type": "text/html" },
    "text/html"
  );

}


async function get() {
  try {
    const token = await getAccessToken();
    await uploadSharePointStuff(token);

    Server.Logger.Log("TOOO" + token);
    console.log("Token:" + token);
    return JSON.stringify({ status: "Good execution", token: token });

  } catch (err) {
    Server.Logger.Error("GET failed: " + err.message);
    return JSON.stringify({ status: "error", method: "GET", message: err.message });
  }
}


