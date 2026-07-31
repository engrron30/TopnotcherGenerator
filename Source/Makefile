TOP_DIR = ..
SRC_DIR = $(TOP_DIR)/Source
APP_DIR = $(SRC_DIR)/Application

CXX = g++
CPPFILES += $(SRC_DIR)/main.cpp
CPPFILES += $(APP_DIR)/Application.cpp

# Header File Linker Directory
LDFLAGS += -I$(APP_DIR)

OUTPUT = GameEngine

all:
	$(CXX) -o $(OUTPUT) $(CPPFILES) $(LDFLAGS)

clean:
	rm -rf $(OUTPUT)
