import DynamicList from './components/DynamicList'

function App() {
	return (
		<div style={{
			minHeight: '100vh',
			backgroundColor: '#f7fafc',
			padding: '3rem 1rem',
			fontFamily: 'system-ui, -apple-system, sans-serif'
		}}>
			<DynamicList />
		</div>
	);
}

export default App