const getWelcomeEmailTemplate = (username, welcomeLink = "#") => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Voxa-Chat</title>
</head>
<body style="margin: 0; padding: 0; width: 100% !important; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
  
  <table width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color: #f8fafc; padding: 40px 10px;">
    <tr>
      <td align="center">
        
        <table width="100%" border="0" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1); border: 1px solid #f1f5f9;">
          
          <tr>
            <td bgcolor="#3b82f6" style="background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%); padding: 50px 40px; text-align: center; position: relative;">
              
              <table align="center" border="0" cellpadding="0" cellspacing="0" style="margin: 0 auto 20px auto; background-color: rgba(255, 255, 255, 0.2); border: 3px solid rgba(255, 255, 255, 0.5); border-radius: 50%; width: 90px; height: 90px;">
                <tr>
                  <td align="center" valign="middle" style="padding: 20px;">
                    <img src="https://img.icons8.com/ios-filled/100/ffffff/speech-bubble-with-dots.png" width="50" height="50" alt="💬" style="display: block; border: 0;">
                  </td>
                </tr>
              </table>
              
              <h1 style="color: #ffffff; margin: 0; font-size: 32px; font-weight: 800; letter-spacing: -1px; line-height: 1.2; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                Welcome to Voxa!
              </h1>
              
              <table align="center" border="0" cellpadding="0" cellspacing="0" style="margin-top: 10px;">
                <tr>
                  <td style="color: rgba(255, 255, 255, 0.95); font-size: 16px; font-weight: 500; letter-spacing: 0.5px;">
                    Connecting you to the world in real-time
                  </td>
                </tr>
              </table>

            </td>
          </tr>
          
          <tr>
            <td style="padding: 40px;">
              <h2 style="color: #0f172a; margin: 0 0 20px 0; font-size: 22px; font-weight: 800; letter-spacing: -0.5px;">
                Hello ${username},
              </h2>
              <p style="color: #475569; font-size: 16px; line-height: 26px; margin: 0 0 35px 0;">
                We're absolutely thrilled to have you join our messaging platform! <strong>Voxa-Chat</strong> connects you with friends, family, and colleagues seamlessly. Let's make communication beautiful, fast, and effortless.
              </p>
              
              <table width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color: #f0f9ff; border-radius: 16px; margin-bottom: 40px;">
                <tr>
                  <td style="padding: 25px;">
                    
                    <table width="100%" border="0" cellpadding="0" cellspacing="0" style="margin-bottom: 20px;">
                      <tr>
                        <td width="24" valign="middle">
                          <img src="https://img.icons8.com/ios-filled/50/0ea5e9/rocket.png" width="20" height="20" alt="🚀" style="display: block; border: 0;">
                        </td>
                        <td style="color: #0369a1; font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; padding-left: 8px;">
                          Let's get started:
                        </td>
                      </tr>
                    </table>

                    <table width="100%" border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="36" valign="top" style="padding-bottom: 16px;">
                          <table border="0" cellpadding="0" cellspacing="0" style="background-color: #bae6fd; border-radius: 50%; width: 28px; height: 28px;">
                            <tr>
                              <td align="center" valign="middle" style="padding: 5px;">
                                <img src="https://img.icons8.com/ios-filled/30/0284c7/user-male-circle.png" width="18" height="18" alt="👤" style="display: block; border: 0;">
                              </td>
                            </tr>
                          </table>
                        </td>
                        <td valign="middle" style="color: #334155; font-size: 15px; font-weight: 600; padding-bottom: 16px; padding-left: 4px;">
                          Set up your gorgeous profile
                        </td>
                      </tr>
                      <tr>
                        <td width="36" valign="top" style="padding-bottom: 16px;">
                          <table border="0" cellpadding="0" cellspacing="0" style="background-color: #bae6fd; border-radius: 50%; width: 28px; height: 28px;">
                            <tr>
                              <td align="center" valign="middle" style="padding: 5px;">
                                <img src="https://img.icons8.com/ios-filled/30/0284c7/add-user-male.png" width="18" height="18" alt="➕" style="display: block; border: 0;">
                              </td>
                            </tr>
                          </table>
                        </td>
                        <td valign="middle" style="color: #334155; font-size: 15px; font-weight: 600; padding-bottom: 16px; padding-left: 4px;">
                          Find and add your contacts
                        </td>
                      </tr>
                      <tr>
                        <td width="36" valign="top" style="padding-bottom: 16px;">
                          <table border="0" cellpadding="0" cellspacing="0" style="background-color: #bae6fd; border-radius: 50%; width: 28px; height: 28px;">
                            <tr>
                              <td align="center" valign="middle" style="padding: 5px;">
                                <img src="https://img.icons8.com/ios-filled/30/0284c7/speech-bubble.png" width="18" height="18" alt="💬" style="display: block; border: 0;">
                              </td>
                            </tr>
                          </table>
                        </td>
                        <td valign="middle" style="color: #334155; font-size: 15px; font-weight: 600; padding-bottom: 16px; padding-left: 4px;">
                          Start your first amazing conversation
                        </td>
                      </tr>
                      <tr>
                        <td width="36" valign="top">
                          <table border="0" cellpadding="0" cellspacing="0" style="background-color: #bae6fd; border-radius: 50%; width: 28px; height: 28px;">
                            <tr>
                              <td align="center" valign="middle" style="padding: 5px;">
                                <img src="https://img.icons8.com/ios-filled/30/0284c7/image.png" width="18" height="18" alt="🖼️" style="display: block; border: 0;">
                              </td>
                            </tr>
                          </table>
                        </td>
                        <td valign="middle" style="color: #334155; font-size: 15px; font-weight: 600; padding-left: 4px;">
                          Share media in real-time
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>
              </table>
              
              <table width="100%" border="0" cellpadding="0" cellspacing="0" style="margin-bottom: 40px;">
                <tr>
                  <td align="center">
                    <a href="${welcomeLink}" style="display: inline-block; background: #2563eb; background: linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%); color: #ffffff; text-decoration: none; padding: 16px 40px; font-size: 16px; font-weight: 700; border-radius: 50px; letter-spacing: 0.5px;">
                      Launch Voxa-Chat &nbsp;&rarr;
                    </a>
                  </td>
                </tr>
              </table>
              
              <table width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color: #f8fafc; border-radius: 12px; border: 1px dashed #cbd5e1;">
                <tr>
                  <td style="padding: 20px; text-align: center;">
                    <p style="color: #64748b; font-size: 15px; line-height: 24px; margin: 0 0 10px 0;">
                      <img src="https://img.icons8.com/material-rounded/48/94a3b8/edit-property.png" width="16" height="16" alt="📝" style="display: inline-block; vertical-align: middle; margin-right: 4px; border: 0;"> 
                      Stuck on something? Drop us a line at <a href="mailto:mahmoudayesh145@gmail.com" style="color: #3b82f6; text-decoration: none; font-weight: 600;">support@gmail.com</a>!
                    </p>
                    <p style="color: #0f172a; font-size: 16px; font-weight: 700; margin: 0;">
                      Happy messaging!
                    </p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>
          
          <tr>
            <td bgcolor="#0f172a" style="background-color: #0f172a; padding: 30px 40px; text-align: center;">
              <p style="color: #94a3b8; font-size: 13px; margin: 0; line-height: 20px;">
                You are receiving this email because you signed up on Voxa-Chat.<br>
                &copy; 2026 Voxa-Chat. All rights reserved.
              </p>
            </td>
          </tr>
          
        </table>
        
      </td>
    </tr>
  </table>
</body>
</html>`;
};

module.exports = { getWelcomeEmailTemplate };
