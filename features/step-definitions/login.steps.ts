import {Given, When, Then, DataTable} from "@cucumber/cucumber";
import {CustomWorld} from "../support/world";
import {LoginPage} from "../../src/pages/LoginPage";
import {HomePage} from "../../src/pages/HomePage";
import {loadFixture} from "../../src/utils/dataLoader";
import {BASE_URL} from "../../src/utils/config"
import {Homepage_URL} from "../../src/utils/config";
import {AttendancePage} from "../../src/pages/AttendancePage";

const users = loadFixture<any>("users.json");


Given("I am on the login page", async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
    await loginPage.goto(BASE_URL);
    await loginPage.assertLoginPageVisible();
});

When("I login with a valid user", async function () {
        const loginPage = new LoginPage(this.page);
        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        );
    }
);

Then("I should see the home page", async function (this: CustomWorld) {
    const homePage = new HomePage(this.page);
    await homePage.assertLoggedIn();
});
Then(/^I click on Account$/, async function (this: CustomWorld) {
    const homePage = new HomePage(this.page);
    await homePage.accountLogin();
});

Then(/^I click on "([^"]*)"$/, async function (this: CustomWorld, linkText: string) {
    const homePage = new HomePage(this.page);
    await homePage.directingToAttendanceLink(linkText)
});
Given(/^I am on the home page$/, async function (this: CustomWorld) {
    const homePage = new HomePage(this.page);
    await homePage.gotoHomePage(Homepage_URL);

});
Then(/^I click on Missing Attendance alert$/, async function (this: CustomWorld) {
    const attendancePage = new AttendancePage(this.page);
    await attendancePage.clickMissingAttendanceBtn();
});
Then(/^I click the first missing attendance$/, async function (this: CustomWorld) {
    const attendancePage = new AttendancePage(this.page);
    await attendancePage.clickFirstMissingAttendance()
});
Then(/^I enter these courses and durations$/, async function (this: CustomWorld, table: DataTable) {
    const attendancePage = new AttendancePage(this.page);
    await attendancePage.enterValuesToFixedClasses(table);
});
Then(/^I enter these courses and durations based on the date of the month$/, async function (this: CustomWorld, table: DataTable) {
    const attendancePage = new AttendancePage(this.page);
    await attendancePage.enterValuesToAlternatingClasses(table);
});
Then(/^I enter attendance durations from fixture "([^"]*)"$/, async function (this: CustomWorld, fileName: string) {
    const attendancePage = new AttendancePage(this.page);
    await attendancePage.enterAttendanceFromJsonFile(fileName)


});
Then(/^I enter "([^"]*)" missing attendances using fixture "([^"]*)"$/, async function (this: CustomWorld, number: number, fileName: string) {
    const attendancePage = new AttendancePage(this.page);
    await attendancePage.fillAllMissingAttendance(fileName, number)
});
Then(/^I click on the date$/, async function (this: CustomWorld){
    const attendancePage = new AttendancePage(this.page);
    await attendancePage.clickOnTheDate();

});
Then(/^I go to "([^"]*)"$/, async function (this: CustomWorld,date:string) {
    const attendancePage = new AttendancePage(this.page);
    await attendancePage.gotoDate(date);
});
Then(/^I find all the days where total time is less than "([^"]*)"$/, async function (this: CustomWorld, duration:string) {
    const attendancePage = new AttendancePage(this.page);
    await attendancePage.findAllAbsentDurations(duration)

});