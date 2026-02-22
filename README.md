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

### Login Page

![Login Page](images/login-page.png)

### Main Dashboard

![Main Page](images/main-page.png)

### Data Browser

![Data Browser](images/data-browser-page.png)

### Edit Object Modal

![Edit Object Modal](images/edit-object-modal.png)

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

### Using Docker Compose (Recommended)

```bash
docker compose up -d
```

To rebuild after changes:

```bash
docker compose up -d --build
```

### Manual Docker Build & Run

```bash
docker build -t vector-db-manager .
```

```bash
docker run -d -p 4000:4000 \
  --add-host=host.docker.internal:host-gateway \
  --name vector-db-manager \
  vector-db-manager
```

The container listens on port `4000` by default.

### Connecting to Vector Databases

When running in Docker, use `host.docker.internal` to connect to databases running on your host machine:

- **Weaviate**: `http://host.docker.internal:8080`
- **Qdrant**: `http://host.docker.internal:6333`

Configure these URLs in the Settings panel within the application.

## Configuration

No environment variables are required. Connection settings (URLs, API keys, credentials) are managed in the UI and stored locally in your browser's localStorage.
