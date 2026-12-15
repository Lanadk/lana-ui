import { CatalogCard } from "./catalog-card";
import { COMPONENT_PREVIEWS } from "./component-previews";
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";

type ComponentEntry = { name: string; description: string; path: string };
type ComponentTheme = { theme: string; items: ComponentEntry[] };

export const CATALOG_TYPES = ["Atoms", "Molecules", "Templates"] as const;
export type CatalogType = (typeof CATALOG_TYPES)[number];

// Rangé par niveau (atoms / molecules / templates), puis par thème. Les noms
// sont ceux des composants, sans le suffixe `Lib`.
const components: Record<CatalogType, ComponentTheme[]> = {
    Atoms: [
        {
            theme: 'Actions',
            items: [
                { name: 'Button', description: 'Bouton et ses variantes', path: '/atoms/button' },
                { name: 'BareButton', description: "Bouton sans habillage autour d'un contenu", path: '/atoms/bare-button' },
            ],
        },
        {
            theme: 'Texte et étiquettes',
            items: [
                { name: 'Span', description: 'Texte inline avec icône', path: '/atoms/span' },
                { name: 'Badge', description: 'Label, tag ou statut', path: '/atoms/badge' },
                { name: 'Avatar', description: 'Photo ronde ou initiales', path: '/atoms/badge-avatar' },
            ],
        },
    ],
    Molecules: [
        {
            theme: 'Formulaires et filtres',
            items: [
                { name: 'Input', description: 'Champ de saisie et de recherche', path: '/molecules/input' },
                { name: 'Select', description: 'Liste déroulante', path: '/molecules/select' },
                { name: 'Checkbox', description: 'Case à cocher', path: '/molecules/checkbox' },
                { name: 'ToggleSwitch', description: 'Interrupteur on / off', path: '/molecules/toggle-switch' },
                { name: 'FilterGroup', description: 'Groupe de contrôles de filtre', path: '/molecules/filter-group' },
                { name: 'FilterPanel', description: 'Filtres en panneau « Filtrer (n) » sur téléphone', path: '/molecules/filter-panel' },
                { name: 'FilterBar', description: 'Barre de filtres complète', path: '/molecules/filter-bar' },
                { name: 'RadioCards', description: 'Choix unique présenté en cartes', path: '/molecules/radio-cards' },
                { name: 'RangeStepper', description: 'Curseur avec boutons − / + pour un pas précis', path: '/molecules/range-stepper' },
                { name: 'TargetTotal', description: 'Total à atteindre, validation bloquée sinon', path: '/molecules/target-total' },
            ],
        },
        {
            theme: 'Données',
            items: [
                { name: 'Table', description: 'Tableau paginé ou non', path: '/molecules/table' },
                { name: 'Charts', description: 'Barres, lignes, camemberts, nuages de points', path: '/molecules/chart' },
                { name: 'Formula', description: "Formule de calcul d'un indicateur et sa légende", path: '/molecules/formula' },
                { name: 'ActivityCalendar', description: "Calendrier d'activité", path: '/molecules/activity-calendar' },
                { name: 'DifficultyGauge', description: 'Jauge de 1 à 5', path: '/molecules/difficulty-gauge' },
                { name: 'Timeline', description: 'Frise chronologique en couloirs', path: '/molecules/timeline' },
                { name: 'OrgChart', description: 'Organigramme (arbre hiérarchique)', path: '/molecules/org-chart' },
                { name: 'ProportionBar', description: "Répartition d'un total en une barre", path: '/molecules/proportion-bar' },
            ],
        },
        {
            theme: 'Cartes',
            items: [
                { name: 'KpiCards', description: 'Cartes KPI, barre et liste résumée', path: '/molecules/cards' },
                { name: 'ExpandableCard', description: 'Carte dépliable', path: '/molecules/expandable-card' },
                { name: 'Bento', description: 'Grille de tuiles de tailles variées', path: '/molecules/bento' },
                { name: 'ScrollHint', description: 'Invitation animée à faire défiler', path: '/molecules/scroll-hint' },
                { name: 'ScrollProgress', description: 'Barre de progression dans la page, un point par section', path: '/molecules/scroll-progress' },
                { name: 'DeviceFrame', description: "Cadre de tablette ou de téléphone autour d'un contenu", path: '/molecules/device-frame' },
            ],
        },
        {
            theme: 'États de page',
            items: [
                { name: 'PageState', description: '404, erreur, aucun résultat', path: '/molecules/page-state' },
                { name: 'ErrorState', description: 'Erreur de chargement et « Réessayer »', path: '/molecules/error-state' },
                { name: 'Callout', description: 'Encadré Remarque / Info / Attention', path: '/molecules/callout' },
                { name: 'ComingSoon', description: 'Aperçu flouté « Disponible bientôt »', path: '/molecules/coming-soon' },
                { name: 'InfoTip', description: "Icône « i » et bulle d'information", path: '/molecules/info-tip' },
                { name: 'HeadingInfo', description: "Titre de bloc et sa bulle d'information", path: '/molecules/heading-info' },
                { name: 'StatusBanner', description: 'Bandeau du réglage appliqué, avec action', path: '/molecules/status-banner' },
                { name: 'Tooltip', description: "Bulle d'aide au survol et au focus clavier", path: '/molecules/tooltip' },
                { name: 'Notification', description: 'Notification temporaire (toast)', path: '/molecules/notification' },
                { name: 'InstallPrompt', description: "Suggestion d'installer l'application", path: '/molecules/install-prompt' },
                { name: 'Spinner', description: 'Indicateur de chargement', path: '/molecules/spinner' },
            ],
        },
        {
            theme: 'Outils',
            items: [
                { name: 'ThemeSwitcher', description: 'Choix du thème du site', path: '/molecules/theme-switcher' },
                { name: 'CodeBlock', description: 'Aperçu + code des démos', path: '/molecules/code-block' },
            ],
        },
        {
            theme: 'Navigation',
            items: [
                { name: 'Tabs', description: 'Onglets accessibles', path: '/molecules/tabs' },
                { name: 'Accordion', description: 'Panneaux repliables accessibles', path: '/molecules/accordion' },
            ],
        },
    ],
    Templates: [
        {
            theme: 'Mise en page',
            items: [
                { name: 'BaseLayout', description: 'Conteneur commun des pages', path: '/template/base-layout' },
                { name: 'PageContent', description: 'Empilement des sections', path: '/template/page-content' },
            ],
        },
        {
            theme: 'En-têtes',
            items: [
                { name: 'PageHeader', description: 'Titre et sous-titre de page', path: '/template/headers/page-header' },
            ],
        },
        {
            theme: 'Sections',
            items: [
                { name: 'AnchorSection', description: 'Navigation par ancres et ses layouts', path: '/template/sections/anchor-section' },
                { name: 'TabSection', description: 'Une section par onglet et son layout', path: '/template/sections/tab-section' },
            ],
        },
    ],
};

export function CatalogPage({ type }: { type: CatalogType }) {
    return (
        <>
            <PageHeaderLib
                title={type}
                subtitle="Survolez un composant pour un aperçu, cliquez pour voir tous ses variants"
            />

            <div className="flex flex-col gap-10">
                {components[type].map((group) => (
                    <section key={group.theme} aria-labelledby={`theme-${group.theme}`}>
                        <h2
                            id={`theme-${group.theme}`}
                            className="mb-4 text-sm font-semibold uppercase tracking-wide"
                            style={{ color: 'var(--lana-subtitle-accent)' }}
                        >
                            {group.theme}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {group.items.map((component) => (
                                <CatalogCard
                                    key={component.name}
                                    name={component.name}
                                    description={component.description}
                                    path={component.path}
                                    preview={COMPONENT_PREVIEWS[component.path]}
                                />
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </>
    );
}
