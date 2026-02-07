import { test } from "@playwright/test";
import { LoginTest } from "../pages/loginpage";

test ('loginTest', async ({page})=>{
    // Login Test Execution
    const loginTest = new LoginTest(page);
    await loginTest.launchURL();
    await loginTest.inValidLoginCredentials();
    await loginTest.emptyLoginCredentials();
    await loginTest.UnRegisteredLoginCredentials();
    await loginTest.ValidLoginCredentials();
});