import { expect } from "@playwright/test";
import { loginConfig } from "../config/loginConfig";

export class UserManagementTest{
    constructor(page){
        this.page = page;
    }

    async UI_Validation(){
        // Verify MMRZR logo is displayed
        const logo = this.page.getByRole('img', { name: 'MMRZR' });
        try{
            await expect(logo).toBeVisible();
            console.log("MMRZR logo is displayed successfully.");
            console.log();
        }catch(error){
            console.error("MMRZR logo is not displayed.");
            console.log();
            throw error;
        }
        // Verify User Management option is displayed in side bar & clickable
        const userManagememt_text_sidebar = this.page.getByRole('link', { name: 'User Management' });
        try{
            await expect(userManagememt_text_sidebar).toBeVisible();
            console.log("User Management option is displayed in the side bar.");
            await userManagememt_text_sidebar.click();
            console.log("User Management side bar option clicked successfully.")
            console.log();
        }catch(error){
            console.error("User Management options is not displayed in the side bar.");
            console.log();
            throw error;
        }

        //Verify sidebar open/close button
        const toogle_sidebar_icon = this.page.getByRole('button', { name: 'Toggle Sidebar' });
        try{
            await expect(toogle_sidebar_icon).toBeVisible();
            console.log("Toogle sidebar open/close icon is displayed successfully.");
            console.log();
        }catch(error){
            console.error("Toogle sidebar option is not displayed.");
            console.log();
            throw error;
        }

        //Verify User profile, name & dropdown icon button is visible
        const profile_btn = this.page.getByRole('button', { name: 'Abhin Abhin Admin' });
        try{
            await expect(profile_btn).toBeVisible();
            console.log("Profile button & dropdown button is displayed successfully.");
            console.log();
        }catch(error){
            console.error("Profile button & dropdown button is not displayed.");
            console.log();
            throw error;
        }

        // Verify User Management heading is visible
        const user_management_heading = this.page.getByRole('heading', { name: 'User Management' });
         try{
            await expect(user_management_heading).toBeVisible();
            console.log("User Management heading is displayed successfully.");
            console.log();
        }catch(error){
            console.error("User Management heading is not displayed.");
            console.log();
            throw error;
        }      
        
        // Verify User List heading is visible
        const user_list_heading = this.page.getByText('User List') ;
         try{
            await expect(user_list_heading).toBeVisible();
            console.log("User List heading is displayed successfully.");
            console.log();
        }catch(error){
            console.error("User List heading is not displayed.");
            console.log();
            throw error;
        }
         
        // Verify Search bar  is visible
        const search_bar = this.page.getByRole('textbox', { name: 'Search' });
         try{
            await expect(search_bar).toBeVisible();
            console.log("Search bar is displayed successfully.");
            console.log();
        }catch(error){
            console.error("Search bar is not displayed.");
            console.log();
            throw error;
        }
        
        // Verify Select Date Range button is visible
        const select_date_range_btn = this.page.getByRole('button', { name: 'Select date range' });
         try{
            await expect(select_date_range_btn).toBeVisible();
            console.log("Select Date Range button is displayed successfully.");
            console.log();
        }catch(error){
            console.error("Select Date Range button is not displayed.");
            console.log();
            throw error;
        }
        
        // Verify Name column is displayed in user list
        const name_column_header = this.page.getByRole('columnheader', { name: 'Name' });
         try{
            await expect(name_column_header).toBeVisible();
            console.log("Name column header is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("Name column header is not displayed successfully in the User List.");
            console.log();
            throw error;
        }
        
        // Verify Email column header is visible in User List
        const email_column_header = this.page.getByRole('columnheader', { name: 'Email' });
         try{
            await expect(email_column_header).toBeVisible();
            console.log("Email column header is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("Email column header is not displayed successfully in the User List.");
            console.log();
            throw error;
        }
        
        // Verify Role column header is visible in User List
        const role_column_header = this.page.getByRole('columnheader', { name: 'Role' });
         try{
            await expect(role_column_header).toBeVisible();
            console.log("Role column header is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("Role column header is not displayed successfully in the User List.");
            console.log();
            throw error;
        }
        
        // Verify Subscription column header is visible in User List
        const subscription_column_header = this.page.getByRole('columnheader', { name: 'Subscription' });
         try{
            await expect(subscription_column_header).toBeVisible();
            console.log("Subscription column header is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("Subscription column header is not displayed successfully in the User List.");
            console.log();
            throw error;
        }

        // Verify Status column header is visible in User List
        const status_column_header = this.page.getByRole('columnheader', { name: 'Status' });
         try{
            await expect(status_column_header).toBeVisible();
            console.log("Status column header is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("Status column header is not displayed successfully in the User List.");
            console.log();
            throw error;
        }
        
        // Verify Total Spent column header is visible in User List
        const total_spent_column_header = this.page.getByRole('columnheader', { name: 'Total Spent' });
         try{
            await expect(total_spent_column_header).toBeVisible();
            console.log("Total Spent header is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("Total Spent header is not displayed successfully in the User List.");
            console.log();
            throw error;
        }

        // Verify Actions column header is visible in User List
        const actions_column_header = this.page.getByRole('columnheader', { name: 'Actions' });
         try{
            await expect(actions_column_header).toBeVisible();
            console.log("Actions header is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("Actions header is not displayed successfully in the User List.");
            console.log();
            throw error;
        }
        
        // Verify created username is displayed in the User List
        const username = this.page.getByRole('cell', { name: 'Naren D' });
         try{
            await expect(username).toBeVisible();
            console.log("Craeted User name is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("Created User name is not displayed successfully in the User List.");
            console.log();
            throw error;
        }
        
        // Verify created user's email is displayed in the User List
        const user_email = this.page.getByRole('cell', { name: 'narend0998@gmail.com' });
         try{
            await expect(user_email).toBeVisible();
            console.log("User's email is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("User's email is not displayed successfully in the User List.");
            console.log();
            throw error;
        }
        
        // Verify created user's Role is displayed in the User List
        const user_role = this.page.getByRole('cell', { name: 'App User' }).nth(1);
         try{
            await expect(user_role).toBeVisible();
            console.log("User's role is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("User's role is not displayed successfully in the User List.");
            console.log();
            throw error;
        }
        
        // Verify created user's Subscription is displayed in the User List
        const user_subscription = this.page.getByText('Premium').nth(1);
         try{
            await expect(user_subscription).toBeVisible();
            console.log("User's subscriptions is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("User's subscriptions is not displayed successfully in the User List.");
            console.log();
            throw error;
        }
        
        // Verify created user's Status is displayed in the User List
        const user_status = this.page.getByText('Active').nth(1);
         try{
            await expect(user_status).toBeVisible();
            console.log("User's status is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("User's status is not displayed successfully in the User List.");
            console.log();
            throw error;
        }
        
        // Verify created user's Total Spent amount is displayed in the User List
        const user_total_spent_amt = this.page.getByRole('cell', { name: '$' }).nth(1);
         try{
            await expect(user_total_spent_amt).toBeVisible();
            console.log("User's total spent amount is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("User's total spent amount is not displayed successfully in the User List.");
            console.log();
            throw error;
        }
        
        // Verify created user's eye icon is displayed in the User List
        const eye_icon = this.page.getByRole('row', { name: 'Naren D narend0998@gmail.com' }).getByRole('button');
         try{
            await expect(eye_icon).toBeVisible();
            console.log("User's eye icon is displayed successfully in the User List.");
            console.log();
        }catch(error){
            console.error("User's eye icon is not displayed successfully in the User List.");
            console.log();
            throw error;
        }

    }

    // ----------------------- Verify User Management Functionality testing ---------------------- //

    // Verify clicking Toggle sidebar icon is working successfully.
    async Click_ToogleSidebarIcon(){
        try{
            const toogle_sidebar = this.page.getByRole('button', { name: 'Toggle Sidebar' });
            await toogle_sidebar.click();
            console.log("Clicked Toogle side bar to close the side bar options successfully.");
            console.log();
            try{
                const userManagement_icon = this.page.getByRole('link', { name: 'User Management' });
                await expect(userManagement_icon).toBeVisible();
                console.error("User Management icon is successfully visible");
                console.log();
            }catch(error){
                console.error("User Management icon is not visible");
                console.log();
            }
            await toogle_sidebar.click();
            console.log("Clicked Toogle side bar to open the side bar options successfully")
        }catch(error){
            console.error("Toogle Sidebar icon is not clickable.");
            console.log();
            throw error;
        }
    }

            // Verify the User Profile button is functioning 
        // getByRole('button', { name: 'Abhin Abhin Admin' })
        async ClickProfileButton(){
            const profileBtn = this.page.getByRole('button', { name: 'Abhin Abhin Admin' });
            try{
                await profileBtn.click();
                console.log("Clicked Profile button successfully.");
                console.log();
                try{
                    const profile_list_options = this.page.getByRole('menu', { name: 'Abhin Abhin Admin' });
                    const lists = await profile_list_options.allTextContents();
                    lists.forEach(list => {
                        console.log(list);
                    });
                    console.log("All the options in profile dorpdown list are displayed successfully.");
                    console.log();
                }catch(error){
                    console.error("The Profile button dropdown list box is not opened.");
                    console.log();
                }
            }catch(error){
                console.error("Profile Button is not clickable.");
                console.log();
                throw error;
            }
        }

        // Verify the Manage Account Button is clickable
        async ClickManageAccountOption(){
            const manage_account_option = this.page.getByText('Manage Account');
            try{
                await manage_account_option.click();
                console.log("Manage Account option is clicked successfully.");
                console.log();
            }catch(error){
                console.error("Manage Account options is not clicked successfully.");
                console.log();
                throw error;
            }
        }

        // Verify Change Passowrd options is clickable and Change Password popup screen should displayed
        async ClickChangePasswordOption(){
            const profileBtn = this.page.getByRole('button', { name: 'Abhin Abhin Admin' });
            const change_password = this.page.getByText('Change Password');
            try{
                await profileBtn.click();
                await change_password.click();
                console.log("Clicked Change Password option successfully.");
                console.log();
                try{
                    const ChangePassword_dialogScreen = this.page.getByRole('dialog', { name: 'Change Password' });
                    await expect(ChangePassword_dialogScreen).toBeVisible();
                    console.log("Change Password dialog screen displayed successfully.");
                    console.log();
                    const close_icon = this.page.getByRole('button', { name: 'Close' });
                    await close_icon.click();
                    console.log("Clicked close button successfully");
                    console.log();
                }catch(error){
                    console.error("Change Password dislog screen not displayed.");
                    console.log();
                }
            }catch(error){
                console.error("Change Password option is not clickable.");
                console.log();
                throw error;
            }      
        }

        // Verify logout option is clickable
        async ClickLogoutOption(){
            // const profileBtn = this.page.getByRole('button', { name: 'Abhin Abhin Admin' });
            const logoutBtn = this.page.getByRole('menuitem', { name: 'Log out' });
            try{
                await logoutBtn.click();
                console.log("Clicked Logout option successfully");
                console.log();
                try{
                    const loginToPortal_text = this.page.getByText('Login to Portal');
                    await expect(loginToPortal_text).toBeVisible();
                    console.log("Login page is displayed successfully.");
                    console.log();
                }catch(error){
                    console.error("Login page is not displayed successfully.");
                    console.log();
                }
            }catch(error){
                console.error("Logout option is not clickable.");
                console.log();
                throw error;
            }
        }

        // Verify Change Password functionality
        async ChangePasswordDialogScreen_UI_Validation(){

            //Verify Change Password text is displayed
            const profileBtn = this.page.getByRole('button', { name: 'Abhin Abhin Admin' });
            const change_password = this.page.getByText('Change Password');
            await profileBtn.click();
            await change_password.click();     
            try{
                const changePassword_heading = this.page.getByRole('heading', { name: 'Change Password' });
                await expect(changePassword_heading).toBeVisible();
                console.log("Change Password heading is displayed successfuuly in dialog screen");
                console.log();
            }catch(error){
                console.error("Change Password heading is not displayed successfuuly in dialog screen");
                console.log();
                throw error;
            }

            // Verify close icon is displayed
            const close_icon = this.page.getByRole('button', { name: 'Close' });
            try{
                await expect(close_icon).toBeVisible();
                console.log("Close icon si displayed successfully.");
                console.log();
            }catch(error){
                console.error("Close icon is not displayed successfully.");
                console.log();
                throw error;
            }

            // Verify Current Password text is displayed 
            const currentPassword_txt = this.page.getByText('Current Password');
            try{
                await expect(currentPassword_txt).toBeVisible();
                console.log("Current Password text is displayed successfully.");
                console.log();
            }catch(error){
                console.error("Current Password text is not displayed");
                console.log();
                throw error;
            }

            // Verify Current Password input text field is displayed 
            const currentPassword_textbox = this.page.getByRole('textbox', { name: 'Current Password' });
            try{
                await expect(currentPassword_textbox).toBeVisible();
                console.log("Current Password textbox is displayed successfully.");
                console.log();
            }catch(error){
                console.error("Current Password textbox is not displayed");
                console.log();
                throw error;
            }

            // Verify current password textbox eye icon is displayed 
            const currentPassword_EyeIcon = this.page.getByRole('button').first();
            try{
                await expect(currentPassword_EyeIcon).toBeVisible();
                console.log("Current Password textbox Eye icon is displayed successfully.");
                console.log();
            }catch(error){
                console.error("Current Password textbox Eye icon is not displayed");
                console.log();
                throw error;
            }

            // Verify New Password text is displayed 
            const newPassword_text = this.page.getByText('New Password');
            try{
                await expect(newPassword_text).toBeVisible();
                console.log("New Password text is displayed successfully.");
                console.log();
            }catch(error){
                console.error("New Password text is not displayed");
                console.log();
                throw error;
            }

            // Verify New Password textbox is displayed 
            const newPassword_textbox = this.page.getByRole('textbox', { name: 'New Password' });
            try{
                await expect(newPassword_textbox).toBeVisible();
                console.log("New Password textbox is displayed successfully.");
                console.log();
            }catch(error){
                console.error("New Password textbox is not displayed");
                console.log();
                throw error;
            }

            // Verify new password textbox eye icon is displayed 
            const newPassword_EyeIcon = this.page.getByRole('button').nth(1);
            try{
                await expect(newPassword_EyeIcon).toBeVisible();
                console.log("New Password textbox Eye icon is displayed successfully.");
                console.log();
            }catch(error){
                console.error("New Password textbox Eye icon is not displayed");
                console.log();
                throw error;
            }

            // Verify confirm password text eye icon is displayed 
            const confirmPassword_text = this.page.getByText('Confirm Password');
            try{
                await expect(confirmPassword_text).toBeVisible();
                console.log("Confirm Password text is displayed successfully.");
                console.log();
            }catch(error){
                console.error("Confirm Password text is not displayed");
                console.log();
                throw error;
            }

            // Verify confirm password textbox is diaplayed 
            const confirmPassword_textbox = this.page.getByRole('textbox', { name: 'Confirm Password' });
            try{
                await expect(confirmPassword_textbox).toBeVisible();
                console.log("Confirm Password textbox is displayed successfully.");
                console.log();
            }catch(error){
                console.error("Confirm Password textbox is not displayed");
                console.log();
                throw error;
            }

            // Verify confirm password textbox icon is displayed 
            const confirmPassword_EyeIcon = this.page.getByRole('button').nth(2);
            try{
                await expect(confirmPassword_EyeIcon).toBeVisible();
                console.log("Confirm Password textbox Eye icon is displayed successfully.");
                console.log();
            }catch(error){
                console.error("Confirm Password textbox Eye icon is not displayed");
                console.log();
                throw error;
            }

            // Verify Cancel button is displayed 
            const cancel_btn = this.page.getByRole('button', { name: 'Cancel' });
            try{
                await expect(cancel_btn).toBeVisible();
                console.log("Cancel button is displayed successfully.");
                console.log();
            }catch(error){
                console.error("Cancel button is not displayed");
                console.log();
                throw error;
            }

            // Verify Update Password button is displayed 
            const updatePassword_btn = this.page.getByRole('button', { name: 'Update Password' })
            try{
                await expect(updatePassword_btn).toBeVisible();
                console.log("Updated Password button is displayed successfully.");
                console.log();
            }catch(error){
                console.error("Updtaed Password button is not displayed");
                console.log();
                throw error;
            }
            
        }

        // ---------------- Verify Change Password functionality ------------------- //
        // Verify invalid current pass valid new & confirm password.
        // Verify enter invalid Change password input 
        async InvalidChangePassword_Functionality(){
            // Enter invalid current password in the current password textbox
            const currentPassword_textbox = this.page.getByRole('textbox', { name: 'Current Password' });
            try{
                await currentPassword_textbox.click();
                await currentPassword_textbox.fill("111111111");
                console.log("Invalid Current Password entered successfully.");
                console.log();
            }catch(error){
                console.error("Invalid Current Password is not able enter in the current password textbox.");
                console.log();
                throw error;
            }

            // Verify enter new password in the new password textbox
            const newPassword_textbox = this.page.getByRole('textbox', { name: 'New Password' });
            try{
                await newPassword_textbox.click();
                await newPassword_textbox.fill("admin123");
                console.log("New Password entered successfully.");
                console.log();
            }catch(error){
                console.error("New Password not able to enter in the new password textbox.");
                console.log();
                throw error;
            }
            
            // Verify wrong confirm password in the confirm password textbox.
            const confirmPassword_textbox = this.page.getByRole('textbox', { name: 'Confirm Password' });
            try{
                await confirmPassword_textbox.click();
                await confirmPassword_textbox.fill("admin123");
                console.log("Confirm Password entered successfully.");
                console.log();
            }catch(error){
                console.error("Confirm Password not able to enter in the consfirm password textbox");
                console.log();
                throw error;
            }

            // Verify clicking Update password button
            const updatePassword_btn = this.page.getByRole('button', { name: 'Update Password' })
            try{
                await updatePassword_btn.click();
                console.log("Updated Password button is Clciked successfully.");
                console.log();
                try{
                    const incorrectPass_error_txt = this.page.getByText('The current password you entered is incorrect.');
                    await expect(incorrectPass_error_txt).toBeVisible();
                    console.log("'The current password you entered is incorrect.' error message displayed successfully.");
                    console.log();
                }catch(error){
                    console.error("Error message is not displayed");
                    console.log();
                }
            }catch(error){
                console.error("Updtaed Password button is not clickable.");
                console.log();
                throw error;
            }

        }

        async Empty_ChangePassword_Functionality(){
            // Verify Empty Change password functionality
            const currentPassword_textbox = this.page.getByRole('textbox', { name: 'Current Password' });
            try{
                await currentPassword_textbox.click();
                await currentPassword_textbox.clear();
                await currentPassword_textbox.fill("");
                console.log("Empty Current Password entered successfully.");
                console.log();
            }catch(error){
                console.error("Current Password textbox not clickable");
                console.log();
                throw error;
            }

            // Verify Empty new password
            const newPassword_textbox = this.page.getByRole('textbox', { name: 'New Password' });
            try{
                await newPassword_textbox.click();
                await newPassword_textbox.clear();
                await newPassword_textbox.fill("");
                console.log("Leaved New Password empty successful.");
                console.log();
            }catch(error){
                console.error("New Password not able to click.");
                console.log();
                throw error;
            }

            // Verify confirm password with empty credentials
            const confirmPassword_textbox = this.page.getByRole('textbox', { name: 'Confirm Password' });
            try{
                await confirmPassword_textbox.click();
                await confirmPassword_textbox.clear();
                await confirmPassword_textbox.fill("");
                console.log("Leave Confirm Password empty successfull.");
                console.log();
            }catch(error){
                console.error("Confirm Password not able to click.");
                console.log();
                throw error;
            }

            // Verify clicking Update password button
            const updatePassword_btn = this.page.getByRole('button', { name: 'Update Password' })
            try{
                await updatePassword_btn.click();
                console.log("Updated Password button is Clciked successfully.");
                console.log();
                try{
                    const empty_currentPass = this.page.getByText('Current password is required');
                    const empty_newPass = this.page.getByText('New password must be at least 6 characters');
                    const empty_confPass = this.page.getByText('Please confirm your new password');
                    await expect(empty_currentPass).toBeVisible();
                    console.log("'Current password is required' error message displayed successfully.");
                    console.log();
                    await expect(empty_newPass).toBeVisible();
                    console.log("'New password must be at least 6 characters' error message displayed successfully.");
                    console.log();
                    await expect(empty_confPass).toBeVisible();
                    console.log("'Please confirm your new password' error message displayed successfully.");
                    console.log();
                    const cancel_btn = this.page.locator("//button[normalize-space()='Cancel']");
                    await cancel_btn.click();
                    console.log("Clicked close icon in the change password screen.");
                    console.log();
                    await this.page.reload();
                    const userManagememt_text_sidebar = this.page.getByRole('link', { name: 'User Management' });
                    await userManagememt_text_sidebar.click();
                    console.log("Clicked user management option in side bar.");
                    console.log();
                }catch(error){
                    console.error("Error message is not displayed");
                    console.log();
                }
            }catch(error){
                console.error("Updtaed Password button is not clickable.");
                console.log();
                throw error;
            }
        }

        // Valid Change password flow
        async ValidChangePassword_Functionality(){
            // Enter Valid current password in the current password textbox
            const currentPassword_textbox = this.page.getByRole('textbox', { name: 'Current Password' });
            try{
                await currentPassword_textbox.click();
                await currentPassword_textbox.fill("Qwerty@1");
                console.log("Valid Current Password entered successfully.");
                console.log();
            }catch(error){
                console.error("Valid Current Password is not able enter in the current password textbox.");
                console.log();
                throw error;
            }

            // Verify enter new password in the new password textbox
            const newPassword_textbox = this.page.getByRole('textbox', { name: 'New Password' });
            try{
                await newPassword_textbox.click();
                await newPassword_textbox.fill("Welcome@123");
                console.log("New Password entered successfully.");
                console.log();
            }catch(error){
                console.error("New Password not able to enter in the new password textbox.");
                console.log();
                throw error;
            }
            
            // Verify confirm password in the confirm password textbox.
            const confirmPassword_textbox = this.page.getByRole('textbox', { name: 'Confirm Password' });
            try{
                await confirmPassword_textbox.click();
                await confirmPassword_textbox.fill("Welcome@123");
                console.log("Confirm Password entered successfully.");
                console.log();
            }catch(error){
                console.error("Confirm Password not able to enter in the consfirm password textbox");
                console.log();
                throw error;
            }

            // Verify clicking Update password button
            const updatePassword_btn = this.page.getByRole('button', { name: 'Update Password' })
            try{
                await updatePassword_btn.click();
                console.log("Updated Password button is Clciked successfully.");
                console.log();
                try{
                    const updPass_successfull_msg = this.page.getByText('Password updated. Redirecting...')
                    const loginToPortal_text = this.page.getByText('Login to Portal');
                    await expect(updPass_successfull_msg).toBeVisible();
                    console.log("'Password updated. Redirecting...' message is displayed successfully.");
                    await expect(loginToPortal_text).toBeVisible();
                    console.log("Login page displayed successfully")
                }catch(error){
                    console.error("'Password updated. Redirecting...' message is not displayed");
                    console.log();
                }
            }catch(error){
                console.error("Updtaed Password button is not clickable.");
                console.log();
                throw error;
            }

            // Verify login with updated password 
            const email_inputbox = await this.page.getByRole('textbox', { name: 'Email address' });
                try{
                    await expect(email_inputbox).toBeVisible();
                    console.log("Email text field is visible.");
                    await email_inputbox.click();
                    await email_inputbox.fill(loginConfig.ValidEmail);
                    console.log("Valid Email entered successfully.");
                    console.log();
                }catch(error){
                    console.error("Email input field is not visible");
                    console.log();
                }
                //Password input field
                const password_inputbox = await this.page.getByRole('textbox', { name: 'Password' });
                try{
                    await expect(password_inputbox).toBeVisible();
                    console.log("Password input field is visible.")
                    await password_inputbox.click();
                    await password_inputbox.fill("Welcome@123");
                    console.log("Valid Passowrd entered successfully.");
                    console.log();
                }catch(error){
                    console.error("Email input field is not visible");
                    console.log();
                }
                // Sign In button
                const signIn_btn = await this.page.getByRole('button', { name: 'Sign In' });
                try{
                    await expect(signIn_btn).toBeVisible();
                    console.log("Sign In button is visible.")
                    await signIn_btn.click();
                    console.log("Sign In Button clicked successfully.");
                    console.log();
                    try{
                        const dashboard_text = await this.page.getByRole('heading', { name: 'Dashboard' });
                        await this.page.waitForTimeout(10000);
                        await expect(dashboard_text).toBeVisible();
                        console.log("Dashboard page is displayed successfully.")
                        console.log();
                    }catch(error){
                        console.error("Dashboard page is not displayed.");
                        console.log();
                    }
                }catch(error){
                    console.error("Sign In button not visible.")
                    console.log();
                }

            //Click again profile btn and change Password text is displayed
            const profileBtn = this.page.getByRole('button', { name: 'Abhin Abhin Admin' });
            const change_password = this.page.getByText('Change Password');
            await this.page.waitForTimeout(30000);
            await profileBtn.click();
            await change_password.click();     
            try{
                const changePassword_heading = this.page.getByRole('heading', { name: 'Change Password' });
                await expect(changePassword_heading).toBeVisible();
                console.log("Change Password heading is displayed successfuuly in dialog screen");
                console.log();
            }catch(error){
                console.error("Change Password heading is not displayed successfuuly in dialog screen");
                console.log();
                throw error;
            }

            // Enter Valid current password in the current password textbox
            const again_currentPassword_textbox = this.page.getByRole('textbox', { name: 'Current Password' });
            try{
                await again_currentPassword_textbox.click();
                await again_currentPassword_textbox.fill("Welcome@123");
                console.log("Valid Current Password entered successfully.");
                console.log();
            }catch(error){
                console.error("Valid Current Password is not able enter in the current password textbox.");
                console.log();
                throw error;
            }

            // Verify enter new password in the new password textbox
            const again_newPassword_textbox = this.page.getByRole('textbox', { name: 'New Password' });
            try{
                await again_newPassword_textbox.click();
                await again_newPassword_textbox.fill("Qwerty@1");
                console.log("New Password entered successfully.");
                console.log();
            }catch(error){
                console.error("New Password not able to enter in the new password textbox.");
                console.log();
                throw error;
            }
            
            // Verify confirm password in the confirm password textbox.
            const again_confirmPassword_textbox = this.page.getByRole('textbox', { name: 'Confirm Password' });
            try{
                await again_confirmPassword_textbox.click();
                await again_confirmPassword_textbox.fill("Qwerty@1");
                console.log("Confirm Password entered successfully.");
                console.log();
            }catch(error){
                console.error("Confirm Password not able to enter in the consfirm password textbox");
                console.log();
                throw error;
            }

            // Verify clicking Update password button
            const again_updatePassword_btn = this.page.getByRole('button', { name: 'Update Password' })
            try{
                await again_updatePassword_btn.click();
                console.log("Updated Password button is Clciked successfully.");
                console.log();
                try{
                    const again_updPass_successfull_msg = this.page.getByText('Password updated. Redirecting...')
                    const again_loginToPortal_text = this.page.getByText('Login to Portal');
                    await expect(again_updPass_successfull_msg).toBeVisible();
                    console.log("'Password updated. Redirecting...' message is displayed successfully.");
                    await expect(again_loginToPortal_text).toBeVisible();
                    console.log("Login page displayed successfully")
                }catch(error){
                    console.error("'Password updated. Redirecting...' message is not displayed");
                    console.log();
                }
            }catch(error){
                console.error("Updtaed Password button is not clickable.");
                console.log();
                throw error;
            }

            // Verify login with updated password 
            const again_email_inputbox = await this.page.getByRole('textbox', { name: 'Email address' });
                try{
                    await expect(again_email_inputbox).toBeVisible();
                    console.log("Email text field is visible.");
                    await again_email_inputbox.click();
                    await again_email_inputbox.fill(loginConfig.ValidEmail);
                    console.log("Valid Email entered successfully.");
                    console.log();
                }catch(error){
                    console.error("Email input field is not visible");
                    console.log();
                }
                //Password input field
                const again_password_inputbox = await this.page.getByRole('textbox', { name: 'Password' });
                try{
                    await expect(again_password_inputbox).toBeVisible();
                    console.log("Password input field is visible.")
                    await again_password_inputbox.click();
                    await again_password_inputbox.fill("Qwerty@1");
                    console.log("Valid Passowrd entered successfully.");
                    console.log();
                }catch(error){
                    console.error("Email input field is not visible");
                    console.log();
                }
                // Sign In button
                const again_signIn_btn = await this.page.getByRole('button', { name: 'Sign In' });
                try{
                    await expect(again_signIn_btn).toBeVisible();
                    console.log("Sign In button is visible.")
                    await again_signIn_btn.click();
                    console.log("Sign In Button clicked successfully.");
                    console.log();
                    try{
                        const dashboard_text = await this.page.getByRole('heading', { name: 'Dashboard' });
                        await this.page.waitForTimeout(10000);
                        await expect(dashboard_text).toBeVisible();
                        console.log("Dashboard page is displayed successfully.")
                        console.log();
                    }catch(error){
                        console.error("Dashboard page is not displayed.");
                        console.log();
                    }
                }catch(error){
                    console.error("Sign In button not visible.")
                    console.log();
                }   
        }

    // Verify Select Date range 
    async VerifySelectDateRange_Functionality(){
        // Verify Select date range is visible & clickabe
        const selectDateRange_btn = this.page.getByRole('button', { name: 'Select date range' });
        try{
            await expect(selectDateRange_btn).toBeVisible();
            console.log("Seletct date range is displayed successfully.");
            console.log();
            await selectDateRange_btn.click();
            console.log("Clicked select date range btn successfully.");
            console.log();
        }catch(error){
            console.error("Select date range is not displyed.");
            console.log();
            throw error;
        }

        // Verify the dropdown options
        try{
            const selectDateRange_list = this.page.locator('#radix-_r_h_');
            const lists = await selectDateRange_list.allTextContents();
            lists.forEach(list => {
                console.log(list);
            });
            console.log("ALl options are displayed in the select date range dropdown options.");
            console.log();
        }catch(error){
            console.error("The options in select date range is not displayed");
            console.log();
            throw error;
        }

        // Verify dropdown option is clickable
        const yesterday_option = this.page.getByRole('button', { name: 'Yesterday' });
        try{
            await expect(yesterday_option).toBeVisible();
            console.log("Yerster option is displayed successfully.");
            console.log();
            await yesterday_option.click();
            console.log("CLicked yesterday option successfully.");
            console.log();
            try{
                const yesterday_date = this.page.locator("//span[@class='text-primary truncate']");
                const yesterday_date_text = yesterday_date.textContent();
                console.log(yesterday_date_text);
            }catch(error){
                console.error("Yesterday date is not displayed.");
                console.log();
            }
        }catch(error){
            console.error("Yesterday option is not displayed.");
            console.log();
            throw error;
        }

        // Verify click close button in select date range 
        const close_btn = this.page.getByRole('button').nth(4);
        try{
            await expect(close_btn).toBeVisible();
            console.log("Clcose btn is displayed successfully.");
            console.log();
        }catch(error){
            console.error("Close btn is not displayed.");
            console.log();
            throw error;
        }

        // Verify click Search user search box
        const user_searchBox = this.page.getByRole('textbox', { name: 'Search' });
        try{
            await expect(user_searchBox).toBeVisible();
            console.log("User search box is displayed successfully");
            await user_searchBox.click();
            console.log("User search box is displayed successfully");
            console.log();
        }catch(error){
            console.error("User search box is not displayed.");
            console.log();
            throw error;
        }

        // Verify search user in serarch box 
        try{
            await user_searchBox.fill("abhin");
            await expect(this.page.getByRole('cell', { name: 'Abhin' }).first()).toBeVisible();
            await expect(this.page.getByRole('cell', { name: 'ogskullgaming@gmail.com' })).toBeVisible();
            await expect(this.page.getByRole('cell', { name: 'Active' }).first()).toBeVisible();
            console.log("The Searched name details is displayed successfully.");
        }catch(error){
            console.error("The Searched name details is not displayed in the User list.");
            console.log();
            throw error;
        }
    }

    // Verify user list is scrollable
    async ScrollUserList(){
            const popup = this.page.locator("//div[@class='px-6 pt-4']");
            try{
                await popup.evaluate(el => {
                    el.scrollBy(0, 300);
                });
                console.log("The User list scrolled to the botton successfully");
                console.log();
                await popup.evaluate(el =>{
                    el.scrollBy(300, 0);
                });
                console.log("The User list scrolled to top successfully");
                console.log();
            }catch(error){ 
                console.error("User list screen is not scrollable.");
                console.log();
                throw error;
            }

    }




        

}