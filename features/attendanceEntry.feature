Feature: Attendance
    @attendance
  Scenario: User can enter
    Given I am on the home page
    Then I should see the home page
    Then I click on Account
    Then I click on "Learning Coach Attendance"
    Then I click on Missing Attendance alert
    Then I click the first missing attendance
    Then  I enter "5" missing attendances using fixture "courses.json"
  @attendance1
  Scenario: Find the days with less than 6 hrs
    Given I am on the home page
    Then I should see the home page
    Then I click on Account
    Then I click on "Learning Coach Attendance"
    Then I click on the date
    Then I go to "December 2, 2025"
    Then I find all the days where total time is less than "6 hr 0 min"
    Then I find all the days where total time is less than "6 hr 0 min"
    Then I find all the days where total time is less than "6 hr 0 min"
    Then I find all the days where total time is less than "6 hr 0 min"

#    Then I enter attendance durations from fixture "courses.json"

#    Then I enter these courses and durations
#      | CourseName | Duration |
#      | ELA 4 E2 VA - Vaughn | 60 |
#      | Math 4 E2 VA - Naulty | 60 |
#      | Reading 4 VA - Vaughn | 60 |
#      | Art 4 E1 VA - Banks | 20 |
#      |Music 4 ED - Holley Lester|20|
#      |Health 4 ED VA - Osborne  | 20 |
#      | Physical Education 4 ED VA - Osborne | 20 |
#      |  K12 Skills Arcade ELA 4 - Frentress | 20 |
#      | K12 Skills Arcade Math 4 - Naulty    | 20 |
#    Then I enter these courses and durations based on the date of the month
#      | CourseName | Duration | Date|
#      | Science 4 VA - Naulty | 60 | Even |
#      | Virginia Studies E2D - Naulty | 60 | Odd |

