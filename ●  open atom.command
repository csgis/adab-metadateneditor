#! /bin/bash

# get current path
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# change cwd
cd "$DIR"

# open atom editor
atom . "./../02  Material" "./../03  App" "./../03  App/src"

# send exit that closes the window if set in terminal-prefs > shell
exit
