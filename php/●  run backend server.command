#! /bin/bash

# get current path
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# change cwd
cd "$DIR"
cd scripts

clear

# run 
php -S localhost:8174 -t .

# keep terminal alive: send shell to prevent exit after run
$SHELL

# send exit that closes the window if set in terminal-prefs > shell
#exit
