O repositório local está no computador. O remoto é outro repositório, geralmente hospedado em um servidor, que permite compartilhar commits e colaborar. 
A sincronização não é automática: é preciso enviar e buscar alterações.

    Repositório local  -- git push --> GitHub
    Repositório local  <-- git pull -- GitHub
    
Verificar versão: git --version
Verificar histórico: git log --oneline

git diff
git diff --staged
--> O primeiro compara mudanças rastreadas ainda não preparadas; o segundo mostra o conteúdo preparado em relação ao último commit. 
Arquivos novos não rastreados não aparecem no git diff comum.

Criação do 0:
1. git init

Confirgurações:
2. git config --global user.name "lizzieeet-tech"                           // --global aplica a configuração à conta do usuário no computador.
3. git config --global user.email "eloiza.mello.s@gmail.com"
4. git config --list
    --> Enter --> Q

Adicionar/Salvar:
5. git status
6. git add . 
7. git status
8. git commit -m "mensagem"

Adicionar ao repositório:
9. git branch -M main --> renomeia a branch atual para main
10. git remote add origin https://github.com/usuario/meu-projeto.git
11. git remote -v --> mostra endereços configurados.
12. git push -u origin main --> envia os commits e configura a associação entre a branch local e a remota.

Criar outras branches:
13. git branch NOMEDANOVABRANCH
14. git branch
15. git switch NOMEDANOVABRANCH
16. git switch -c NOMEDANOVABRANCH

feature/	 Nova funcionalidade
fix/	     Correção de erro
docs/	     Documentação
refactor/	 Reestruturação
test/	     Testes
experiment/	 Experimentos

Merge entre branch:
17. git switch main
18. git switch -c NOMEDANOVABRANCH
19. git add .
20 git commit -m "docs: mensagem"
21. git switch main
22. git merge NOMEDANOVABRANCH

Remoção de branch:
23. git branch -d NOMEDABRANCH

Sincronizar:
git push origin <branch> --> Envia commits locais à branch remota associada
git pull origin <branch> --> Busca alterações remotas e integra à branch atual
git fetch origin --> Busca informações e commits do remoto sem integrar à branch atual

Clonar repositório remoto:
1. git clone https://github.com/usuario/meu-projeto.git
2. cd meu-projeto
3. git status
4. git remote -v


git add .
git status
git commit -m "Funções iniciais"
git branch -M main
git remote add origin https://github.com/lizzieeett-tech/Estudos_de_Programa-o.git
git push -u origin main
git branch Novas_Funcionalidades
git branch
git push -u origin main
git pull origin main --allow-unrelated-histories
git push -u origin main
git add .
git commit -m "Resolve conflito e junta históricos"
git push -u origin main