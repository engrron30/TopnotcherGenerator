-include config.mk

TOP_DIR := ..
SRC_DIR := $(TOP_DIR)/Source
OBJ_DIR := $(TOP_DIR)/Objects
OUT_DIR := $(TOP_DIR)/Output

# CPP Directories
APP_DIR := $(SRC_DIR)/Application
LOG_DIR := $(SRC_DIR)/Logging

CXX ?= g++
CXXFLAGS := -std=c++20 -Wall -Wextra
CXXFLAGS += -I$(APP_DIR)
CXXFLAGS += -I$(LOG_DIR)

# CPP Files
SRCS := $(wildcard $(SRC_DIR)/*.cpp)
SRCS += $(wildcard $(APP_DIR)/*.cpp)
SRCS += $(wildcard $(LOG_DIR)/*.cpp)
OBJS := $(patsubst $(SRC_DIR)/%.cpp,$(OBJ_DIR)/%.o,$(SRCS))
EXE ?= Output
TARGET := $(OUT_DIR)/$(EXE)

all: $(TARGET)

$(TARGET): $(OBJS)
	@mkdir -p $(OUT_DIR)
	$(CXX) $(OBJS) -o $@

$(OBJ_DIR)/%.o: $(SRC_DIR)/%.cpp
	@mkdir -p $(dir $@)
	$(CXX) $(CXXFLAGS) -c $< -o $@

clean:
	rm -rf $(OBJ_DIR) $(OUT_DIR)

.PHONY: all clean
