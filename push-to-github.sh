#!/bin/bash

# Script pour pousser le projet sur GitHub
# Remplacez VOTRE_USERNAME et NOM_DU_REPO par vos valeurs

echo "Configuration du remote GitHub..."
echo "Entrez votre nom d'utilisateur GitHub:"
read GITHUB_USERNAME

echo "Entrez le nom de votre dépôt GitHub:"
read REPO_NAME

GITHUB_URL="https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"

echo "Ajout du remote origin..."
git remote add origin $GITHUB_URL

echo "Push vers GitHub..."
git push -u origin main

echo "✅ Projet poussé avec succès sur GitHub!"
echo "Votre dépôt est disponible à: $GITHUB_URL"

