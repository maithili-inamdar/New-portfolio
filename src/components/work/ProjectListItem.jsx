import { Grid, GridItem, ImageFrame, Button } from '../../design-system'
import './ProjectListItem.css'

/**
 * One project row: text on one side, image bleeding to the card's
 * edge on the other. Reused by the Home page's Selected Work section
 * and the full Work page so every project gets the same treatment.
 */
function ProjectListItem({ title, description, image, href = '#', ctaLabel = 'View Case Study' }) {
  return (
    <div className="work-item">
      <Grid columns={12} gap="lg" className="work-item__grid">
        <GridItem span={5} className="work-item__content">
          <h3 className="ds-text-h3 work-item__title">{title}</h3>
          <p className="ds-text-body work-item__description">{description}</p>
          <Button href={href} variant="secondary" size="sm" className="work-item__cta">
            {ctaLabel}
          </Button>
        </GridItem>
        <GridItem span={7} className="work-item__image">
          <ImageFrame ratio="auto" radius="none" fit="cover" src={image} alt={title ? `${title} preview` : ''} />
        </GridItem>
      </Grid>
    </div>
  )
}

export default ProjectListItem
