import { test } from "@playwright/test";
import { LoginTest } from "../pages/loginpage";
import { UserManagementTest } from "../pages/user_management";

test ('UserManagementTest', async ({page})=>{
    // User Management Test Execution
    const loginTest = new LoginTest(page);
    const usermanagementTest = new UserManagementTest(page);
    await loginTest.launchURL();   // Verify the URL is launching the Website 
    await loginTest.ValidLoginCredentials();   // Verify the user can Login with valid credentials
    await usermanagementTest.UI_Validation();   // Verify the all the UI elements are displayed successfully
    await usermanagementTest.Click_ToogleSidebarIcon();   // Verify the Toogle Sidebar icon/button is functioning
    await usermanagementTest.ClickProfileButton();   // Verify the Profile button is clickable & display the options inside the dropdown list
    await usermanagementTest.ClickManageAccountOption();   // Verify Manage Account is clickable
    await usermanagementTest.ClickChangePasswordOption();   // Verify Change Password options is clickable
    await usermanagementTest.ClickLogoutOption();   // Verify Logout options is clickable
    await loginTest.ValidLoginCredentials();   // Login again after clicking the Logout option
    await usermanagementTest.ChangePasswordDialogScreen_UI_Validation();   // Verify Change Password dialog screen Ui validation
    await usermanagementTest.InvalidChangePassword_Functionality();   // Verify invalid change password functionality
    await usermanagementTest.Empty_ChangePassword_Functionality();   // Verify empty change password functionality
    // await usermanagementTest.ValidChangePassword_Functionality();   // Verify valid change password functionality & verify user can able to login with updated password
    await usermanagementTest.VerifySelectDateRange_Functionality();  // Verify Select date range functionality
    await usermanagementTest.ScrollUserList();  //  Verify User list screen is scrollable.

    
});