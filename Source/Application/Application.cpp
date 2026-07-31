#include <iostream>
#include <iomanip>

#include "Application.h"

using namespace std;

/* Application Constructor */

// Application Default Constructor
Application::Application() {
    this->app_name = APP_NAME;
    this->app_vers = APP_VERSION;
    this->app_auth = APP_AUTHOR;
}

/* Application Accessors */
string Application::getAppName(void) { return app_name; }
string Application::getAppVers(void) { return app_vers; }
string Application::getAppAuth(void) { return app_auth; }

/* Application Mutators */
void Application::setAppName(string app_name) { this->app_name = app_name; }
void Application::setAppVers(string app_vers) { this->app_vers = app_vers; }
void Application::setAppAuth(string app_auth) { this->app_auth = app_auth; }

/* Helper Methods */
void Application::showAttributes(void)
{
    cout << "################################################" << endl << endl;
    cout << string(DEFAULT_WHITESPACE_NUM, ' ') << "Name:    " << this->app_name << endl; 
    cout << string(DEFAULT_WHITESPACE_NUM, ' ') << "Version: " << this->app_vers << endl; 
    cout << string(DEFAULT_WHITESPACE_NUM, ' ') << "Author:  " << this->app_auth << endl; 
    cout << endl;
    cout << "################################################" << endl;
}
