export const INITIAL_FILTERS = {
    category: "",
    isFree: false,
    hasOutlets: false,
    wifiQuality: "",
    callFriendly: false,
};

export function buildDefinitionExpression(filters) {
    if (!filters) return "1=1";

    const clauses = [];

    if (filters.category) {
        if (filters.category === "Cafenea") {
            clauses.push("category IN ('Cafenea', 'Anti-cafenea')");
        } else {
            const safeCategory = filters.category.replace(/'/g, "''");
            clauses.push(`category = '${safeCategory}'`);
        }
    }

    if (filters.wifiQuality) {
        const minWifi = Number(filters.wifiQuality);
        if (!Number.isNaN(minWifi)) {
            clauses.push(`wifiQuality >= ${minWifi}`);
        }
    }

    if (filters.isFree) {
        clauses.push("isFree = 1");
    }

    if (filters.hasOutlets) {
        clauses.push("hasOutlets = 1");
    }

    if (filters.callFriendly) {
        clauses.push("callFriendly = 1");
    }

    return clauses.length > 0 ? clauses.join(" AND ") : "1=1";
}

export default function FilterPanel({ filters, onChange, onReset }) {
    const handleSelectChange = (e) => {
        const { name, value } = e.target;
        onChange({ ...filters, [name]: value });
    };

    const handleCheckboxChange = (e) => {
        const { name, checked } = e.target;
        onChange({ ...filters, [name]: checked });
    };

    return (
        <aside className="filter-panel" aria-label="Filtre locații">
            <div className="filter-panel__header">
                <h2>Filtre</h2>
                <button type="button" className="btn-reset" onClick={onReset}>
                    Reset
                </button>
            </div>

            <div className="filter-group">
                <label htmlFor="category">Categorie</label>
                <select
                    id="category"
                    name="category"
                    value={filters.category}
                    onChange={handleSelectChange}
                >
                    <option value="">Toate</option>
                    <option value="Cafenea">Cafenea</option>
                    <option value="Spatiu public">Biblioteca</option>
                    <option value="Coworking">Coworking</option>
                </select>
            </div>

            <div className="filter-group">
                <label htmlFor="wifiQuality">Calitate Wi-Fi minimă</label>
                <select
                    id="wifiQuality"
                    name="wifiQuality"
                    value={filters.wifiQuality}
                    onChange={handleSelectChange}
                >
                    <option value="">Oricare</option>
                    <option value="3">3/5 sau mai mare</option>
                    <option value="4">4/5 sau mai mare</option>
                    <option value="5">5/5</option>
                </select>
            </div>

            <div className="filter-checkboxes">
                <label className="checkbox-item">
                    <input
                        type="checkbox"
                        name="isFree"
                        checked={filters.isFree}
                        onChange={handleCheckboxChange}
                    />
                    <span>Acces gratuit</span>
                </label>

                <label className="checkbox-item">
                    <input
                        type="checkbox"
                        name="hasOutlets"
                        checked={filters.hasOutlets}
                        onChange={handleCheckboxChange}
                    />
                    <span>Prize disponibile</span>
                </label>

                <label className="checkbox-item">
                    <input
                        type="checkbox"
                        name="callFriendly"
                        checked={filters.callFriendly}
                        onChange={handleCheckboxChange}
                    />
                    <span>Potrivit pentru apeluri</span>
                </label>
            </div>
        </aside>
    );
}
