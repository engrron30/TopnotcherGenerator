#ifndef _APPLICATION_H_
#define _APPLICATION_H_

#include <iostream>
using namespace std;

#define APP_NAME        "GameEngine"
#define APP_VERSION     "0.0.0"
#define APP_AUTHOR      "RonRos"

#define DEFAULT_WHITESPACE_NUM      5

class Application {
    private:
        string app_name;
        string app_vers;
        string app_auth;

    public:
        /* Constructor */
        Application();

        /* Application Accessors */
        string getAppName();
        string getAppVers();
        string getAppAuth();

        /* Application Mutators */
        void setAppName(string app_name);
        void setAppVers(string app_vers);
        void setAppAuth(string app_auth);

        /* Helper Methods */
        void showAttributes();
};

#endif
