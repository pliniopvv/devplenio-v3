#!/bin/bash

cicle_folders() {
    folders=("backend" "frontend" "tools")

    for i in "${folders[@]}"; do
        echo "Joing $i"
        cd "$i" || continue
        echo "Doing $1"
        $1
        cd ..
    done
}

clear_node_modules() {
    folders=("backend" "frontend" "tools")

    for i in "${folders[@]}"; do
        if [ -d "$i/node_modules" ]; then
            echo "Removendo $i/node_modules..."
            rm -rf "$i/node_modules"
        fi
    done
}

install_node_modules() {
    cicle_folders "yarn install"
}

copy_source() {
    clean_node_modules

    cp -rv * $1
}