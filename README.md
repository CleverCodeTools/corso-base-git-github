# Corso Base Completo Git & GitHub

> [!WARNING]
> Non trovo più il codice del calcolo del fattoriale scritto in HTML, CSS e JS che ho mostrato nel video YouTube.
> Per questo motivo ho deciso di creare una nuova versione che lascerò in questo repository.
> In ogni caso questo repository vuole rappresentare un punto di riferimento per nuovi progetti che ognuno di voi vorrà pubblicare su GitHub.

## Requisiti per seguire il corso

Per seguire questo corso è necessario installare:

- Un IDE come [vscode](https://code.visualstudio.com/), [nvim](https://neovim.io/) o altri
- [git](https://git-scm.com/install/) (per gli utenti macOS consiglio [Homebrew](https://brew.sh/))

## Configurazione globale di git

Dopo aver installato `git`, dobbiamo configurare sia lo username che l'email utilizzando i seguenti comandi:

```bash
# git config --global user.name "AntonioBerna"
git config --global user.name <username>

# git config --global user.email "antoniobernardini@live.com"
git config --global user.email <email>
```

> [!NOTE]
> Lo `<username>` e la `<email>` devono essere quelli del vostro account GitHub personale.

## Inizializzare git all'interno di un progetto

Il progetto sul quale andremo a ragionare è `fattoriale` presente all'interno della cartella `corso-base-git-github`.

Entriamo nella directory del progetto (o working directory) con il seguente comando:

```bash
cd corso-base-git-github
```

quindi utilizziamo il comando

```bash
git init
```

per inizializzare git all'interno del progetto.
Per vedere se tutto è andato a buon fine possiamo usare il seguente comando:

```bash
$ ls -la
...
.git
...
```

e se tra tutti i file e cartelle della directory di progetto troviamo la directory `.git` allora abbiamo inizializzato il progetto correttamente.

## Creazione del repository su GitHub

Per creare il repository conviene seguire il [corso su YouTube partendo dal minuto 5:57](https://youtu.be/x-YfzhppzcQ?t=357).

## Sincronizzare la working directory con il repository GitHub

Successivamente bisogna collegare il progetto `corso-base-git-github` al repository Github usando il comando:

```bash
# git remote add origin https://github.com/CleverCodeTools/corso-base-git-github.git
git remote add origin <remote-url>
```

dove `<remote-url>` viene preso all'interno del repository GitHub cliccando sul bottone `Code`, di colore verde, e copiando il link sotto la voce `HTTPS`.

---

### Esempio

![](.github/imgs/git-remote-add.png)

---

Infine occorre sincronizzare il progetto `corso-base-git-github` con il repository remote usando il seguente comando:

```bash
# git pull origin main
git pull origin <branch-name>
```

> [!WARNING]
> Nelle versioni vecchie di GitHub il branch default era `master`.
> Tuttavia questo è cambiato nelle versioni recenti in favore del branch `main`.

## Sincronizzare il repository GitHub con la working directory

Bene, ora usando il seguente comando:

```bash
git status
```

possiamo vedere quali file o directory dobbiamo sincronizzare con il repository GitHub rispetto alla working directory.

Nel nostro caso dovremmo aggiungere tutto quello che è contenuto nella directory corrente, quindi:

```bash
# `.` è la directory corrente.
git add .
```

> [!NOTE]
> In questo caso ho aggiunto anche un file particolare: `.gitignore`.
> Questo file permette di specificare quali file o directory non devono essere sincronizzati con il repository GitHub rispetto alla working directory.
> Molto spesso questo include password, chiavi di API o variabili d'ambiente.
> Questo argomento verrà approfondito meglio durante il Corso Intermedio di Git & GitHub.

> [!NOTE]
> Nel repository troverai anche la cartella `.github`.
> Questa cartella contiene tutte le configurazioni del repository come immagini, workflows, ...
> Questo argomento verrà approfondito meglio durante il Corso Intermedio di Git & GitHub.

> [!NOTE]
> Un altro file che troverai nel repository è: `.gitattributes`.
> In questo file è possibile specificare degli attributi relativi al repository.
> Nel mio caso specifico che il linguaggio Markdown con il quale ho scritto questa documentazione deve essere rilevato da GitHub.

Successivamente bisogna creare una commit relativa alle modifiche fatte (e quindi ai file aggiunti) con il comando:

```bash
# git commit -m "First release 🎉"
git commit -m <msg>
```

Infine per effettuare la vera e propria sincronizzazione tra il repository GitHub e la working directory usiamo il seguente comando:

```bash
# git push origin main
git push origin <branch>
```

## E se modifico qualcosa all'interno della working directory?

In questo caso operiamo come abbiamo visto prima, quindi:

```bash
git status
```

per vedere quali file o directory dobbiamo sincronizzare con il repository GitHub rispetto alla working directory.

ed infine:

```bash
# git commit -m "Update something ⚡️"
git commit -m <msg>

# git push origin main
git push origin <branch>
```

## E se cambio computer?

Se cambi computer oppure lavori su due computer allo stesso progetto, ti basterà sincronizzare tutte le modifiche sul repository GitHub, usando il comando `git push`.
Fatto ciò potrai usare il seguente comando:

```bash
# git clone https://github.com/CleverCodeTools/corso-base-git-github.git
git clone <remote-url>
```

per clonare il repository fino all'ultima modifica effettuata (ultimo commit).

> [!NOTE]
> Si noti che `<remote-url>` è lo stesso che abbiamo analizzato [prima](#sincronizzare-la-working-directory-con-il-repository-github).
