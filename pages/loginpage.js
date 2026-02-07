import { expect } from "@playwright/test";
import {loginConfig} from "../config/loginConfig";

export class LoginTest{
    constructor(page){
        this.page = page;
    }

    // Launch URL 
    async launchURL(){
        try{
            await this.page.goto(loginConfig.url);
            console.log("URL launched successfully.")
            console.log();
        }catch(error){
            console.error("Failed to launch URL");
            console.log();
            throw error;
        }
    }

    // Invalid Login Credentials
    async inValidLoginCredentials(){   
        //Email input field     
        const email_inputbox = await this.page.getByRole('textbox', { name: 'Email address' });
        try{
            await expect(email_inputbox).toBeVisible();
            console.log("Email text field is visible.");
            await email_inputbox.click();
            await email_inputbox.fill(loginConfig.InValidEmail);
            console.log("Invalid Email entered successfully.");
            console.log();
            try{
                const error_msg = await this.page.getByText('Please enter a valid email');
                await expect(error_msg).toBeVisible();
                console.log("Error message is dispayed");
                console.log();
                await expect(error_msg).toHaveText("Please enter a valid email address.");
                console.log("Displayed error : ", await error_msg.textContent());
            }catch(error){
                console.error("Error message is not displayed.");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Email input field is not visible");
            console.log();
            throw error;
        }
        //Password input field
        const password_inputbox = await this.page.getByRole('textbox', { name: 'Password' });
        try{
            await expect(password_inputbox).toBeVisible();
            console.log("Password input field is visible.")
            await password_inputbox.click();
            await password_inputbox.fill(loginConfig.InValidPassword);
            console.log("Invalid Passowrd entered successfully.");
            console.log();
        }catch(error){
            console.error("Email input field is not visible");
            console.log();
            throw error;
        }
        // Sign In button
        const signIn_btn = await this.page.getByRole('button', { name: 'Sign In' });
        try{
            await expect(signIn_btn).toBeDisabled();
            console.log("Sign In button is disabled.")
        }catch(error){
            console.error("Sign In button enabled.")
            console.log();
            throw error;
        }
    }

    // Empty Login Credentials
    async emptyLoginCredentials(){   
        //Email input field     
        const email_inputbox = await this.page.getByRole('textbox', { name: 'Email address' });
        try{
            await expect(email_inputbox).toBeVisible();
            console.log("Email text field is visible.");
            await email_inputbox.click();
            await email_inputbox.clear();
            await email_inputbox.fill(loginConfig.EmptyEmail);
            console.log("Email leaved empty successfully.");
            console.log();
        }catch(error){
            console.error("Email input field is not visible");
            console.log();
            throw error;
        }
        //Password input field
        const password_inputbox = await this.page.getByRole('textbox', { name: 'Password' });
        try{
            await expect(password_inputbox).toBeVisible();
            console.log("Password input field is visible.")
            await password_inputbox.click();
            await password_inputbox.clear();
            await password_inputbox.fill(loginConfig.EmptyPassword);
            console.log("Passowrd leaved empty successfully.");
            console.log();
        }catch(error){
            console.error("Email input field is not visible");
            console.log();
            throw error;
        }
        // Sign In button
        const signIn_btn = await this.page.getByRole('button', { name: 'Sign In' });
        try{
            await expect(signIn_btn).toBeDisabled();
            console.log("Sign In button is disabled.")
        }catch(error){
            console.error("Sign In button enabled.")
            console.log();
            throw error;
        }
    }

    // UnRegistered Login Credentials
    async UnRegisteredLoginCredentials(){   
        //Email input field     
        const email_inputbox = await this.page.getByRole('textbox', { name: 'Email address' });
        try{
            await expect(email_inputbox).toBeVisible();
            console.log("Email text field is visible.");
            await email_inputbox.click();
            await email_inputbox.fill(loginConfig.UnRegEmail);
            console.log("Un Regiestered Email entered successfully.");
            console.log();
        }catch(error){
            console.error("Email input field is not visible");
            console.log();
            throw error;
        }
        //Password input field
        const password_inputbox = await this.page.getByRole('textbox', { name: 'Password' });
        try{
            await expect(password_inputbox).toBeVisible();
            console.log("Password input field is visible.")
            await password_inputbox.click();
            await password_inputbox.fill(loginConfig.UnRegPassword);
            console.log("Un Registered Passowrd entered successfully.");
            console.log();
        }catch(error){
            console.error("Email input field is not visible");
            console.log();
            throw error;
        }
        // Sign In button
        const signIn_btn = await this.page.getByRole('button', { name: 'Sign In' });
        try{
            await expect(signIn_btn).toBeVisible();
            console.log("Sign In button is visible.")
            await signIn_btn.click();
            console.log("Sign In Button clicked successfully.");
            console.log();
            try {
                const errorPopup = this.page.getByText('Invalid email or password.');
                await expect(errorPopup).toBeVisible();
                console.log("Error popup message is visible.");
                console.log();
                await expect(errorPopup).toHaveText("Invalid email or password. Please try again.");
                const errorText = await errorPopup.textContent();
                console.log("Displayed error:", errorText);
                console.log();
            }catch(error) {
                console.error("Error popup message is not displayed.");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Sign In button not visible.")
            console.log();
            throw error;
        }
    }

    // Valid Login Credentials
    async ValidLoginCredentials(){   
        //Email input field     
        const email_inputbox = await this.page.getByRole('textbox', { name: 'Email address' });
        try{
            await expect(email_inputbox).toBeVisible();
            console.log("Email text field is visible.");
            await email_inputbox.click();
            await email_inputbox.clear();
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
            await password_inputbox.clear();
            await password_inputbox.fill(loginConfig.ValidPassword);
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
                await this.page.waitForTimeout(5000);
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

}