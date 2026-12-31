"use client";

// The labels hold functions: a Server Component can only hand them to `LanaUIProvider`
// as a reference to this file, which `"use client"` makes them.

/**
 * Texts displayed by the library components. `LANA_LABELS_EN` is the default
 * set; a project provides another one (or part of one) through `LanaUIProvider`.
 */
export interface LanaLabels {
    activityCalendar: { less: string; more: string; total: (count: number, formattedCount: string, year: number) => string };
    /** Name of the period a bar stands for, `date` being its first day. */
    activityTracks: { day: (date: string) => string; week: (date: string) => string; month: (date: string) => string };
    backLink: { ariaLabel: (destination: string) => string };
    mobileDisclosure: { show: string; hide: string };
    stepper: { previous: string; next: string; position: (step: number, total: number) => string };
    thresholdBars: { threshold: (name: string) => string };
    codeViewer: { loading: string; error: string; lines: (start: number, end: number) => string; excerptOf: (file: string, start: number, end: number) => string };
    common: {
        noData: string;
        loading: string;
        value: string;
        cancel: string;
        close: string;
        choose: string;
        apply: string;
        reset: string;
    };
    chart: {
        legendGroup: string;
        showAll: string;
        pointColor: string;
        radarSelect: string;
    };
    callout: { note: string; info: string; warning: string };
    comingSoon: string;
    difficulty: {
        levels: [string, string, string, string, string];
        ariaLabel: (label: string, level: number) => string;
    };
    conversation: {
        participants: (count: number) => string;
        readMore: string;
        readLess: string;
        showMore: (remaining: number) => string;
    };
    errorState: { message: string; retry: string };
    journey: { current: string; upcoming: string };
    matchNavigator: {
        previous: string;
        next: string;
        total: (count: number) => string;
        position: (current: number, count: number) => string;
    };
    expandableCard: {
        empty: string;
        loadError: string;
        readMore: string;
        readLess: string;
        showMore: (remaining: number) => string;
    };
    filterBar: {
        sortTitle: string;
        filtersTitle: string;
        addFilter: string;
        pendingChanges: string;
        removeFilter: (field: string) => string;
        valuePlaceholder: string;
        /** Accessible names of the two fields of a filter row. */
        operatorLabel: (field: string) => string;
        valueLabel: (field: string) => string;
        types: Record<"string" | "date" | "number" | "enum" | "select", string>;
        operators: Record<"contains" | "startsWith" | "endsWith" | "equals" | "after" | "before" | "greaterThan" | "lessThan", string>;
    };
    filterPanel: { seeResults: string; trigger: (activeCount: number) => string };
    formula: { equals: string; over: string; subscript: string; superscript: string };
    infoTip: { ariaLabel: (subject: string) => string; moreInfo: string };
    installPrompt: { dismiss: string };
    notification: { close: string };
    orgChart: {
        expand: (title: string) => string;
        collapse: (title: string) => string;
        expandAll: string;
        collapseAll: string;
        layoutGroup: string;
        layouts: { tree: string; pyramid: string };
    };
    pageHeader: { readMore: string; readLess: string };
    /** Accessible names of the − / + buttons, `label` being the name of the setting. */
    rangeStepper: { decrease: (label: string) => string; increase: (label: string) => string };
    scrollProgress: { ariaLabel: string };
    sections: { navLabel: string; navAriaLabel: (label: string) => string };
    select: { placeholder: string };
    table: {
        empty: string;
        /** Name of the area that scrolls sideways, for a table without `ariaLabel`. */
        region: string;
        exportCsv: string;
        exportJson: string;
        exporting: string;
        first: string;
        previous: string;
        next: string;
        last: string;
        pageInfo: (page: number, pageCount: number) => string;
        totalInfo: (total: number) => string;
        loadingInfo: string;
    };
    targetTotal: {
        total: (formatted: string) => string;
        excess: (formatted: string) => string;
        missing: (formatted: string) => string;
        points: (formatted: string, n: number) => string;
    };
    themeSwitcher: { ariaLabel: string; light: string; dark: string; accessible: string };
    timeline: {
        ariaLabel: string;
        between: (start: string, end: string) => string;
        since: (start: string) => string;
        event: (date: string, label: string) => string;
    };
}

/** French labels, for a French-speaking project: `<LanaUIProvider base={LANA_LABELS_FR} locale="fr-FR">`. */
export const LANA_LABELS_FR: LanaLabels = {
    activityCalendar: { less: "Moins", more: "Plus", total: (n, formatted, year) => `${formatted} activité${n >= 2 ? "s" : ""} en ${year}` },
    activityTracks: { day: (date) => date, week: (date) => `Semaine du ${date}`, month: (date) => `Mois du ${date}` },
    backLink: { ariaLabel: (destination) => `Retour : ${destination}` },
    mobileDisclosure: { show: "Le détail +", hide: "Masquer le détail −" },
    stepper: { previous: "Étape précédente", next: "Étape suivante", position: (step, total) => `Étape ${step} sur ${total}` },
    thresholdBars: { threshold: (name) => `Trait en pointillés : ${name}.` },
    codeViewer: { loading: "Chargement du code…", error: "Le code n'a pas pu être chargé.", lines: (start, end) => `Lignes ${start} à ${end}`, excerptOf: (file, start, end) => `Extrait de ${file}, lignes ${start} à ${end}` },
    common: {
        noData: "Aucune donnée",
        loading: "Chargement…",
        value: "Valeur",
        cancel: "Annuler",
        close: "Fermer",
        choose: "— choisir —",
        apply: "Appliquer",
        reset: "Réinitialiser",
    },
    chart: {
        legendGroup: "Séries affichées : cliquer pour n'afficher que certaines",
        showAll: "Tout afficher",
        pointColor: "Couleur des points",
        radarSelect: "Afficher",
    },
    callout: { note: "Remarque", info: "Info", warning: "Attention" },
    comingSoon: "Disponible bientôt",
    difficulty: {
        levels: ["Facile", "Accessible", "Modéré", "Avancé", "Expert"],
        ariaLabel: (label, level) => `Difficulté : ${label} (${level}/5)`,
    },
    conversation: {
        participants: (n) => `${n} participant${n > 1 ? "s" : ""}`,
        readMore: "Lire la suite",
        readLess: "Réduire",
        showMore: (n) => `Afficher la suite (${n})`,
    },
    errorState: { message: "Impossible de charger ces données pour le moment.", retry: "Réessayer" },
    journey: { current: "en cours", upcoming: "à venir" },
    matchNavigator: {
        previous: "Occurrence précédente", next: "Occurrence suivante",
        total: (n) => `${n} occurrence${n > 1 ? "s" : ""}`, position: (i, n) => `${i} sur ${n}`,
    },
    expandableCard: { empty: "Aucun élément à afficher.", loadError: "Impossible de charger le détail.",
        readMore: "Lire la suite", readLess: "Réduire", showMore: (n) => `Afficher la suite (${n})`,
    },
    filterBar: {
        sortTitle: "Tri",
        filtersTitle: "Filtres",
        addFilter: "+ Ajouter un filtre",
        pendingChanges: "Modifications non appliquées",
        removeFilter: (field) => `Supprimer le filtre « ${field} »`,
        valuePlaceholder: "Valeur...",
        operatorLabel: (field) => `Opérateur du filtre « ${field} »`,
        valueLabel: (field) => `Valeur du filtre « ${field} »`,
        types: { string: "Texte", date: "Date", number: "Nombre", enum: "Liste", select: "Liste" },
        operators: {
            contains: "contient",
            startsWith: "commence par",
            endsWith: "finit par",
            equals: "égal à",
            after: "à partir du",
            before: "jusqu’au",
            greaterThan: "au moins",
            lessThan: "au plus",
        },
    },
    filterPanel: { seeResults: "Voir les résultats", trigger: (n) => `Filtrer${n > 0 ? ` (${n})` : ""}` },
    formula: { equals: "égale", over: "divisé par", subscript: "indice", superscript: "exposant" },
    infoTip: { ariaLabel: (subject) => `Définition : ${subject}`, moreInfo: "Plus d'informations" },
    installPrompt: { dismiss: "Plus tard" },
    notification: { close: "Fermer la notification" },
    orgChart: {
        expand: (title) => `Déplier « ${title} »`,
        collapse: (title) => `Replier « ${title} »`,
        expandAll: "Tout déplier",
        collapseAll: "Tout replier",
        layoutGroup: "Affichage de l'organigramme",
        layouts: { tree: "Arbre", pyramid: "Pyramide" },
    },
    pageHeader: { readMore: "En savoir plus", readLess: "Réduire" },
    rangeStepper: { decrease: (label) => `${label} : diminuer`, increase: (label) => `${label} : augmenter` },
    scrollProgress: { ariaLabel: "Progression dans la page" },
    sections: { navLabel: "Sections", navAriaLabel: (label) => `Navigation — ${label}` },
    select: { placeholder: "Sélectionner une option" },
    table: {
        empty: "Aucun résultat",
        region: "Tableau",
        exportCsv: "Exporter CSV",
        exportJson: "Exporter JSON",
        exporting: "Export",
        first: "Première",
        previous: "Précédent",
        next: "Suivant",
        last: "Dernière",
        pageInfo: (page, pageCount) => `Page ${page} / ${pageCount}`,
        totalInfo: (total) => ` — ${total} résultat(s)`,
        loadingInfo: " — chargement...",
    },
    targetTotal: {
        total: (formatted) => `Total : ${formatted}`,
        excess: (formatted) => ` · ${formatted} de trop`,
        missing: (formatted) => ` · il manque ${formatted}`,
        points: (formatted, n) => `${formatted} point${n >= 2 ? "s" : ""}`,
    },
    themeSwitcher: { ariaLabel: "Thème", light: "Clair", dark: "Sombre", accessible: "Accessible" },
    timeline: {
        ariaLabel: "Frise chronologique",
        between: (start, end) => `du ${start} au ${end}`,
        since: (start) => `depuis le ${start}`,
        event: (date, label) => `${date} : ${label}`,
    },
};

/** English labels, the default set. */
export const LANA_LABELS_EN: LanaLabels = {
    activityCalendar: { less: "Less", more: "More", total: (n, formatted, year) => `${formatted} activit${n === 1 ? "y" : "ies"} in ${year}` },
    activityTracks: { day: (date) => date, week: (date) => `Week of ${date}`, month: (date) => `Month of ${date}` },
    backLink: { ariaLabel: (destination) => `Back to ${destination}` },
    mobileDisclosure: { show: "Details +", hide: "Hide details −" },
    stepper: { previous: "Previous step", next: "Next step", position: (step, total) => `Step ${step} of ${total}` },
    thresholdBars: { threshold: (name) => `Dashed line: ${name}.` },
    codeViewer: { loading: "Loading code…", error: "The code could not be loaded.", lines: (start, end) => `Lines ${start} to ${end}`, excerptOf: (file, start, end) => `Excerpt of ${file}, lines ${start} to ${end}` },
    common: {
        noData: "No data",
        loading: "Loading…",
        value: "Value",
        cancel: "Cancel",
        close: "Close",
        choose: "— choose —",
        apply: "Apply",
        reset: "Reset",
    },
    chart: {
        legendGroup: "Displayed series: click to show only some of them",
        showAll: "Show all",
        pointColor: "Point color",
        radarSelect: "Show",
    },
    callout: { note: "Note", info: "Info", warning: "Warning" },
    comingSoon: "Coming soon",
    difficulty: {
        levels: ["Easy", "Accessible", "Moderate", "Advanced", "Expert"],
        ariaLabel: (label, level) => `Difficulty: ${label} (${level}/5)`,
    },
    conversation: {
        participants: (n) => `${n} participant${n > 1 ? "s" : ""}`,
        readMore: "Read more",
        readLess: "Show less",
        showMore: (n) => `Show more (${n})`,
    },
    errorState: { message: "This data cannot be loaded right now.", retry: "Retry" },
    journey: { current: "in progress", upcoming: "to come" },
    matchNavigator: {
        previous: "Previous match", next: "Next match",
        total: (n) => `${n} match${n > 1 ? "es" : ""}`, position: (i, n) => `${i} of ${n}`,
    },
    expandableCard: {
        empty: "Nothing to show.", loadError: "Could not load the details.",
        readMore: "Read more", readLess: "Show less", showMore: (n) => `Show more (${n})`,
    },
    filterBar: {
        sortTitle: "Sort",
        filtersTitle: "Filters",
        addFilter: "+ Add a filter",
        pendingChanges: "Unapplied changes",
        removeFilter: (field) => `Remove the “${field}” filter`,
        valuePlaceholder: "Value...",
        operatorLabel: (field) => `Operator for “${field}”`,
        valueLabel: (field) => `Value for “${field}”`,
        types: { string: "Text", date: "Date", number: "Number", enum: "List", select: "List" },
        operators: {
            contains: "contains",
            startsWith: "starts with",
            endsWith: "ends with",
            equals: "equals",
            after: "on or after",
            before: "on or before",
            greaterThan: "at least",
            lessThan: "at most",
        },
    },
    filterPanel: { seeResults: "See results", trigger: (n) => `Filter${n > 0 ? ` (${n})` : ""}` },
    formula: { equals: "equals", over: "divided by", subscript: "subscript", superscript: "superscript" },
    infoTip: { ariaLabel: (subject) => `Definition: ${subject}`, moreInfo: "More information" },
    installPrompt: { dismiss: "Later" },
    notification: { close: "Close the notification" },
    orgChart: {
        expand: (title) => `Expand “${title}”`,
        collapse: (title) => `Collapse “${title}”`,
        expandAll: "Expand all",
        collapseAll: "Collapse all",
        layoutGroup: "Org chart layout",
        layouts: { tree: "Tree", pyramid: "Pyramid" },
    },
    pageHeader: { readMore: "Read more", readLess: "Show less" },
    rangeStepper: { decrease: (label) => `${label}: decrease`, increase: (label) => `${label}: increase` },
    scrollProgress: { ariaLabel: "Reading progress" },
    sections: { navLabel: "Sections", navAriaLabel: (label) => `Navigation — ${label}` },
    select: { placeholder: "Select an option" },
    table: {
        empty: "No results",
        region: "Table",
        exportCsv: "Export CSV",
        exportJson: "Export JSON",
        exporting: "Exporting",
        first: "First",
        previous: "Previous",
        next: "Next",
        last: "Last",
        pageInfo: (page, pageCount) => `Page ${page} / ${pageCount}`,
        totalInfo: (total) => ` — ${total} result(s)`,
        loadingInfo: " — loading...",
    },
    targetTotal: {
        total: (formatted) => `Total: ${formatted}`,
        excess: (formatted) => ` · ${formatted} too many`,
        missing: (formatted) => ` · ${formatted} missing`,
        points: (formatted, n) => `${formatted} point${n === 1 ? "" : "s"}`,
    },
    themeSwitcher: { ariaLabel: "Theme", light: "Light", dark: "Dark", accessible: "Accessible" },
    timeline: {
        ariaLabel: "Timeline",
        between: (start, end) => `from ${start} to ${end}`,
        since: (start) => `since ${start}`,
        event: (date, label) => `${date}: ${label}`,
    },
};
