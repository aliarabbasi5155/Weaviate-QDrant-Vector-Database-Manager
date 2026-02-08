# Vector DB Manager

A modern, intuitive web-based management interface for Weaviate and Qdrant vector databases. Built with Next.js, TypeScript, and shadcn/ui.

## What it does

Vector DB Manager provides a comprehensive dashboard for managing vector databases with the following capabilities:

- **Database Management**: Switch between Weaviate and Qdrant databases
- **Collection/Class Management**: Create, view, and delete collections with custom properties
- **Object Operations**: Full CRUD operations for vector objects with bulk operations support
- **Search Functionality**: Advanced vector similarity search and text-based property search
- **Statistics Dashboard**: Real-time database metrics, cluster health monitoring, and performance tracking
- **Modern UI**: Responsive design with dark/light theme support

## Screenshots

### Weaviate Manager Dashboard

![Weaviate Manager Dashboard](screenshots/weaviate-dashboard.png)

### Qdrant Manager Dashboard

![Qdrant Manager Dashboard](screenshots/qdrant-dashboard.png)

## Installation

### Prerequisites

- Node.js 18+
- Weaviate or Qdrant instance (local or cloud)

### Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd w-manager
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure database connections**
   On first launch, you’ll be prompted to enter your Weaviate and Qdrant connection settings. These are saved in your browser and can be updated later in **Settings**.

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

## Docker

### Build

```bash
docker build -t vector-db-manager .
```

### Run

```bash
docker run --rm -p 4000:4000 \
  -e WEAVIATE_URL=http://localhost:8080 \
  -e WEAVIATE_API_KEY=your-api-key-here \
  -e QDRANT_URL=http://localhost:6333 \
  -e QDRANT_API_KEY=your-api-key-here \
  -e DATABASE_TYPE=weaviate \
  vector-db-manager
```

The container listens on port `4000` by default.

## Environment Variables

No environment variables are required. Connection settings are managed in the UI and stored locally in your browser.
